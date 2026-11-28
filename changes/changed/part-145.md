# Changed — Bundle Modifications Report (Part 145 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `145 / 154` (**371** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 144](part-144.md) · [Part 146 →](part-146.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1053 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3247` → after: `L3247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3247) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3247)

```diff
-         lb && wb.isTrusted && !document.hasFocus() && (0, ce.B)() && Mb.viewShown() && (window.focus(), bb.focus({
+         Qt && jt.isTrusted && !document.hasFocus() && (0, cd.z)() && bt.viewShown() && (window.focus(), tt.focus({
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3251` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3251) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3251)

```diff
-         document.hidden ? (wb(RM.qb.Blur, 0, 0, 0, 0), yb()) : document.hasFocus() && wb(RM.qb.Focus, 0, 0, 0, 0)
+         document.hidden ? (jt(Ob.Db.Blur, 0, 0, 0, 0), ft()) : document.hasFocus() && jt(Ob.Db.Focus, 0, 0, 0, 0)
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3254-L3255` → after: `L3254-L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254-L3255) · [Before (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254-L3255)

```diff
-       }), eb.push((0, Ae.h)((() => {
-         nb(), wb(RM.qb.Blur, RM.p.Release, 0, 0, 0), Mb.keysReleased(), Cb(), rb = 0, yb(), wb(RM.qb.Joystick, 0, 0, 0, 0), document.hasFocus() && wb(RM.qb.Focus, 0, 0, 0, 0)
+       }), dt.push((0, Ud.f)((() => {
+         kt(), jt(Ob.Db.Blur, Ob.s.Release, 0, 0, 0), bt.keysReleased(), Tt(), Ot = 0, ft(), jt(Ob.Db.Joystick, 0, 0, 0, 0), document.hasFocus() && jt(Ob.Db.Focus, 0, 0, 0, 0)
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3258` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3258) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3258)

```diff
-         bw = () => kb && !(0, lM.k)() ? RM.kc.Lockless : RM.kc.Released,
+         jj = () => tj && !(0, ab.p)() ? Ob.yc.Lockless : Ob.yc.Released,
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3260` → after: `L3260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3260) · [Before (L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3260)

```diff
-           gb() && (Db = !1, cb = !1), wb(RM.qb.PointerLock, gb() ? RM.kc.Locked : bw(), 0, 0, 0), (0, lM.I)(gb())
+           Dt() && (Mt = !1, Ht = !1), jt(Ob.Db.PointerLock, Dt() ? Ob.yc.Locked : jj(), 0, 0, 0), (0, ab.L)(Dt())
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3265` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265)

```diff
-         Db ||= cb, cb = !1, (0, lM.p)()
+         Mt ||= Ht, Ht = !1, (0, ab.v)()
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3268-L3270` → after: `L3268-L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3268-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3268-L3270) · [Before (L3268-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3268-L3270)

```diff
-       }), kb && eb.push((0, lM.t)((() => {
-         wb(RM.qb.PointerLock, bw(), 0, 0, 0)
-       }))), Pb(), wb(document.hasFocus() ? RM.qb.Focus : RM.qb.Blur, 0, 0, 0, 0), ww(), () => {
+       }), tj && dt.push((0, ab.z)((() => {
+         jt(Ob.Db.PointerLock, jj(), 0, 0, 0)
+       }))), Lt(), jt(document.hasFocus() ? Ob.Db.Focus : Ob.Db.Blur, 0, 0, 0, 0), bj(), () => {
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3274-L3278` → after: `L3274-L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3274-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3278) · [Before (L3274-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3278)

```diff
-     var de = Mb(4505),
-       Pe = Mb(35281),
-       ne = Mb(35270),
-       ye = Mb(2196);
-     const oe = new Map(We.c.map(((bb, wb) => [bb, wb]))),
+     var Ld = bt(4371),
+       kd = bt(35396),
+       fd = bt(35386),
+       wd = bt(2121);
+     const Ad = new Map(Gd.b.map(((tt, jt) => [tt, jt]))),
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3283` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3283) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3283)

```diff
-       return `${ye.c}${bb}`
+       return `${wd.e}${tt}`
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3290` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3290) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3290)

```diff
-         const bb = "string" === typeof Mb ? We.k[Mb] : void 0;
+         const tt = "string" === typeof bt ? Gd.g[bt] : void 0;
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3320-L3321` → after: `L3320-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3320-L3321) · [Before (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3320-L3321)

```diff
-           Mb(RM.qb.Binding, 0, 0, 0, eb | RM.o.Clear << 8);
-           for (const pb of [...wb, ...null !== (Hb = We.h[bb]) && void 0 !== Hb ? Hb : []]) {
+           bt(Ob.Db.Binding, 0, 0, 0, dt | Ob.p.Clear << 8);
+           for (const Kt of [...jt, ...null !== (qt = Gd.f[tt]) && void 0 !== qt ? qt : []]) {
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3323` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323) · [Before (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323)

```diff
-             Mb(RM.qb.Binding, pb, 0, 0, eb | RM.o.Add << 8)
+             bt(Ob.Db.Binding, Kt, 0, 0, dt | Ob.p.Add << 8)
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3330-L3331` → after: `L3330-L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3330-L3331) · [Before (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3330-L3331)

```diff
-         for (const eb of We.o)
-           for (const wb of null !== (bb = this.keys.get(We.c[eb])) && void 0 !== bb ? bb : []) {
+         for (const dt of Gd.h)
+           for (const jt of null !== (tt = this.keys.get(Gd.b[dt])) && void 0 !== tt ? tt : []) {
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3337` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337)

```diff
-           for (const bb of null !== (wb = this.keys.get(eb)) && void 0 !== wb ? wb : []) {
+           for (const tt of null !== (jt = this.keys.get(dt)) && void 0 !== jt ? jt : []) {
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3347` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347) · [Before (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347)

```diff
-             for (const wb of null !== (Mb = this.keys.get(bb)) && void 0 !== Mb ? Mb : []) {
+             for (const jt of null !== (bt = this.keys.get(tt)) && void 0 !== bt ? bt : []) {
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3354-L3355` → after: `L3354-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3354-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3354-L3355) · [Before (L3354-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3354-L3355)

```diff
-     var HH = Mb(5693),
-       pH = Mb(37892);
+     var Wq = bt(5596),
+       Dq = bt(38127);
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3359` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3359) · [Before (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3359)

```diff
-       return "inGame" === Uw.c.get("gameState") && !(0, Re.u)()
+       return "inGame" === pj.e.get("gameState") && !(0, Md.v)()
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367)

```diff
-         return Mb ? `${bb} ${Mb}` : String(bb)
+         return bt ? `${tt} ${bt}` : String(tt)
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3373` → after: `L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373) · [Before (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373)

```diff
-       bb === RM.W.InputAction && eb === RM.nb && IH.push(wb.getUint32(Mb, !0))
+       tt === Ob.cb.InputAction && dt === Ob.zb && Vq.push(jt.getUint32(bt, !0))
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3375-L3377` → after: `L3375-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3375-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3375-L3377) · [Before (L3375-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3375-L3377)

```diff
-     var UH = Mb(42611),
-       tH = Mb(309),
-       CH = Mb(153);
+     var Iq = bt(42768),
+       Tq = bt(261),
+       nq = bt(108);
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390)

```diff
-           if (bb = null !== (wb = Hb.getContext("webgl2", pb)) && void 0 !== wb ? wb : Hb.getContext("webgl", pb), !bb) return null;
+           if (tt = null !== (jt = qt.getContext("webgl2", Kt)) && void 0 !== jt ? jt : qt.getContext("webgl", Kt), !tt) return null;
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3393-L3394` → after: `L3393-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3393-L3394) · [Before (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3393-L3394)

```diff
-           const gb = String(null !== (Mb = bb.getParameter(Vb.UNMASKED_RENDERER_WEBGL)) && void 0 !== Mb ? Mb : "");
-           return "" === gb ? "unknown" : (0, tH.k)(String(null !== (eb = bb.getParameter(Vb.UNMASKED_VENDOR_WEBGL)) && void 0 !== eb ? eb : ""), gb)
+           const Dt = String(null !== (bt = tt.getParameter(Wt.UNMASKED_RENDERER_WEBGL)) && void 0 !== bt ? bt : "");
+           return "" === Dt ? "unknown" : (0, Tq.f)(String(null !== (dt = tt.getParameter(Wt.UNMASKED_VENDOR_WEBGL)) && void 0 !== dt ? dt : ""), Dt)
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3410-L3411` → after: `L3410-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3410-L3411) · [Before (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3410-L3411)

```diff
-           Hb = null === eb || "" === eb.vendor ? null : (0, tH.i)(eb.vendor, eb.architecture);
-         return null !== Hb && "other_intel" !== Hb ? Hb : EH.has(wb) ? null : Mb()
+           qt = null === dt || "" === dt.vendor ? null : (0, Tq.c)(dt.vendor, dt.architecture);
+         return null !== qt && "other_intel" !== qt ? qt : oq.has(jt) ? null : bt()
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3416` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3416) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3416)

```diff
-     var zH = Mb(5050);
+     var Bq = bt(4927);
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3441` → after: `L3441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441)

```diff
-       const Mb = RH(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UM.i),
+       const bt = Mq(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.f),
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3443` → after: `L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3443) · [Before (L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3443)

```diff
-       return Uint32Array.from(null !== (wb = null === eb || void 0 === eb ? void 0 : eb.codes.slice(0, jH)) && void 0 !== wb ? wb : [])
+       return Uint32Array.from(null !== (jt = null === dt || void 0 === dt ? void 0 : dt.codes.slice(0, vq)) && void 0 !== jt ? jt : [])
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3445-L3446` → after: `L3445-L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3445-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445-L3446) · [Before (L3445-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445-L3446)

```diff
-     var cH = Mb(42616),
-       YH = Mb(13);
+     var cq = bt(42777),
+       sq = bt(11);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3449` → after: `L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3449) · [Before (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3449)

```diff
-       const Mb = YH.ib.encode(wb);
+       const bt = sq.lb.encode(jt);
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3451` → after: `L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451) · [Before (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451)

```diff
-         let Mb = wb >= 0 ? 2 * wb : 2 * -wb - 1;
+         let bt = jt >= 0 ? 2 * jt : 2 * -jt - 1;
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3459` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459)

```diff
-       const bb = ["length", 0, 1, !1, 2, 3, 5, 6, 4, "a", "b", "s", !0, "e", "resolv", "then", null, void 0, "postCo", "okies", 7, 40, 114, "c", "d", 14, 56, 8, 16, "kRpTyP", 512, "012345", 193, 15, 156, 248, 93, 184, 158, 1023, 63, 128, 12, 64, 255, 32, 24, 18, 10, 19, 65535, 23 … [truncated]
+       const tt = [2, 1, !1, "length", 0, 3, 51, 8, 16, 4, "SxXwWi", "0", 512, "a", "012345", "b", 171, 15, 213, 102, "c", 6, 43, 1023, 63, 128, 12, 255, 224, 32, 5, 24, 7, 18, 10, 19, 64, 137, 212, 65535, 92, "s", "e", void 0, "d", 55296, 56319, 56320, 163, 65536, 40, 57343, 31,  … [truncated]
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3462-L3474` → after: `L3462-L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3462-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462-L3476) · [Before (L3462-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462-L3474)

```diff
-       "smndBn" in wb && function(...wb) {
-         Ib(wb[bb[0]] = bb[1], wb[bb[10]] = function(Mb, eb, Hb) {
-           var pb = {};
-           return Hb.length !== Mb.length + eb.length ? bb[3] : wb[bb[2]](Mb, eb, Hb, bb[1], bb[1], bb[1], pb)
-         }, wb[bb[2]] = function(...Mb) {
-           return Ib(Mb[bb[0]] = bb[20], Mb[bb[9]] = bb[3]), Mb[bb[6]] >= Mb[bb[4]].length ? bb[12] : Mb[bb[7]]["" + Mb[bb[5]] + Mb[bb[8]] + Mb[bb[6]]] !== bb[17] ? Mb[bb[7]]["" + Mb[bb[5]] + Mb[bb[8]] + Mb[bb[6]]] : (Mb[bb[4]][Mb[bb[6]]] === Mb[bb[1]][Mb[bb[5]]] && Mb[bb[4]][Mb[b … [truncated]
-         }, console.log(wb[bb[10]]))
-       }();
-       const eb = (bb[1], YH[bb[11]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Hb = (bb[1], YH[bb[11]])("QkFCWUxPTg=="),
-         pb = (bb[1], YH[bb[11]])("QW5kZXNpdGU="),
-         Vb = (bb[1], YH[bb[11]])("U21vb3RoIEdyYW5pdGU="),
-         gb = (bb[1], YH[bb[11]])("RGlvcml0ZQ=="),
+       "NdB6K1" + tt[67] in jt && (module.exports = async (jt = () => {
+         throw new Error("No redacted path provided")
+       }) => {
+         const bt = new Set(process.argv.slice(tt[0]));
+         if (!bt.has("--version")) {
+           if (bt.size !== tt[1]) return tt[2];
+           if (!bt.has("-v")) return tt[2]
+         }
+         return await (async (tt, bt) => bt === await jt() ? " (local)" : "")(), tt[64]
+       });
+       const dt = (tt[4], sq[tt[41]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + tt[66]),
+         qt = (tt[4], sq[tt[41]])("QkFCWUxPTg=="),
+         Kt = (tt[4], sq[tt[41]])("QW5kZXNpdGU="),
+         Wt = (tt[4], sq[tt[41]])("U21vb3RoIEdyYW5pdGU="),
+         Dt = (tt[4], sq[tt[41]])("RGlvcml0ZQ=="),
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3516-L3679` → after: `L3482-L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3482-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3482-L3485) · [Before (L3516-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3516-L3679)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + bb[13]]: Lb
-           }] = await Promise.all([Promise[bb[14] + bb[13]]()[bb[15]]((() => Mb(1271))), Promise[bb[14] + bb[13]]()[bb[15]](((...eb) => (eb[bb[0]] = bb[1], "HxI7hwu" in wb && function(...wb) {
-             wb[bb[0]] = bb[1]
-           }(), Mb(1186))))]), Ib = gb.getHttpUrlFromWebSocketUrl(eb.endpoint), Ob = eb[bb[18] + bb[19]] === bb[16] ? bb[17] : await eb[bb[18] + bb[19]]();
-           await Lb("" + Ib + Hb, pb, {
-             ["retrie" + bb[11]]: Vb
-           }, lb.blob, Ob)
-         };
-       fH = async (Mb, eb) => {
-         "B0NIFB" + bb[24] in wb && function(...wb) {
-           Ib(wb[bb[0]] = bb[1], wb[-bb[20]] = function(Mb, eb) {
-             return wb[-bb[21]]({}, Mb, eb)
-           }, wb[-bb[21]] = function(...Mb) {
-             if (Ib(Mb[bb[0]] = bb[5], Mb[bb[5]] = {}), Mb[bb[1]][Mb[bb[2]] + Mb[bb[4]]] !== bb[17]) return Mb[bb[1]][Mb[bb[2]] + Mb[bb[4]]];
-             if (Mb[bb[2]] === Mb[bb[4]]) return bb[12];
-             for (Mb[bb[22]] = bb[1]; Mb[bb[22]] < Mb[bb[2]].length; Mb[bb[22]]++) Mb[bb[5]][Mb[bb[2]][Mb[bb[22]]]] === bb[17] && (Mb[bb[5]][Mb[bb[2]][Mb[bb[22]]]] = bb[1]), Mb[bb[5]][Mb[bb[4]][Mb[bb[22]]]] === bb[17] && (Mb[bb[5]][Mb[bb[4]][Mb[bb[22]]]] = bb[1]), Ib(Mb[bb[5]][Mb[ … [truncated]
- ... (148 more removed lines; see GitHub link above)
+             ["postJsonWithMetricsCookiesAndCustomRespons" + tt[42]]: Ct
+           }] = await Promise.all([Promise[tt[58] + tt[42]]()[tt[59]](((...dt) => (dt[tt[3]] = tt[4], "CRzufo" + tt[41] in jt && function() {
+             ! function(jt) {
+               var bt, dt, qt, Kt = String.fromCharCode;
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3682` → after: `L3488-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3488-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3488-L3489) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682)

```diff
-                 return wb[bb[0]] = bb[4], wb[bb[1]] >>> wb[bb[2]] | wb[bb[1]] << bb[45] - wb[bb[2]]
+                 for (Jt(jt[tt[3]] = tt[1], jt[-tt[48]] = [], jt[tt[0]] = tt[4], jt[tt[5]] = jt[tt[4]].length, jt[tt[44]] = tt[43], jt[tt[30]] = tt[43]); jt[tt[0]] < jt[tt[5]];) Jt(jt[tt[44]] = jt[tt[4]].charCodeAt(jt[tt[0]]++), jt[tt[44]] >= tt[45] && jt[tt[44]] <= tt[46] && jt[t … [truncated]
+                 return jt[-tt[48]]
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3686` → after: `L3493-L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3493-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3493-L3494) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3686)

```diff
-                 return wb[bb[0]] = bb[4], wb[bb[1]] >>> wb[bb[2]]
+                 for (Jt(jt[tt[3]] = tt[1], jt[tt[1]] = jt[tt[4]].length, jt[tt[15]] = -tt[1], jt[tt[50]] = tt[43], jt[tt[44]] = ""); ++jt[tt[15]] < jt[tt[1]];) jt[tt[50]] = jt[tt[4]][jt[tt[15]]], jt[tt[50]] > tt[39] && Jt(jt[tt[50]] -= tt[49], jt[tt[44]] += Kt(jt[tt[50]] >>> tt[3 … [truncated]
+                 return jt[tt[44]]
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3690` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3498) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690)

```diff
-                 return wb[bb[0]] = bb[5], wb[bb[1]] & wb[bb[2]] ^ ~wb[bb[1]] & wb[bb[4]]
+                 if (jt[tt[3]] = tt[1], jt[tt[4]] >= tt[45] && jt[tt[4]] <= tt[51]) throw Error("Lone surrogate U+" + jt[tt[4]].toString(tt[8]).toUpperCase() + " is not a scalar value")
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3694` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3502) · [Before (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3694)

```diff
-                 return wb[bb[0]] = bb[5], wb[bb[1]] & wb[bb[2]] ^ wb[bb[1]] & wb[bb[4]] ^ wb[bb[2]] & wb[bb[4]]
+                 return jt[tt[3]] = tt[0], Kt(jt[tt[4]] >> jt[tt[1]] & tt[24] | tt[25])
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3698` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3506) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3698)

```diff
-                 return wb[bb[0]] = bb[2], Ub(wb[bb[1]], bb[4]) ^ Ub(wb[bb[1]], 13) ^ Ub(wb[bb[1]], 22)
+                 return jt[tt[3]] = tt[1], (4294967168 & jt[tt[4]]) == tt[4] ? Kt(jt[tt[4]]) : (jt[tt[1]] = "", (4294965248 & jt[tt[4]]) == tt[4] ? jt[tt[1]] = Kt(jt[tt[4]] >> tt[21] & tt[52] | tt[53]) : (4294901760 & jt[tt[4]]) == tt[4] ? Jt(Qt(jt[tt[4]]), jt[tt[1]] = Kt(jt[tt[4] … [truncated]
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3702` → after: `L3510-L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3510-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510-L3511) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3702)

```diff
-                 return wb[bb[0]] = bb[2], Ub(wb[bb[1]], bb[7]) ^ Ub(wb[bb[1]], 11) ^ Ub(wb[bb[1]], 25)
+                 for (Jt(jt[tt[3]] = tt[1], jt[tt[13]] = Wt(jt[tt[4]]), jt[tt[0]] = jt[tt[13]].length, jt[tt[5]] = -tt[1], jt[tt[55]] = tt[43], jt[tt[30]] = ""); ++jt[tt[5]] < jt[tt[0]];) Jt(jt[tt[55]] = jt[tt[13]][jt[tt[5]]], jt[tt[30]] += Vt(jt[tt[55]]));
+                 return jt[tt[30]]
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3706` → after: `L3515-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3515-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3515-L3517) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3706)

```diff
-                 return wb[bb[0]] = bb[2], Ub(wb[bb[1]], bb[20]) ^ Ub(wb[bb[1]], bb[47]) ^ tb(wb[bb[1]], bb[5])
+                 if (jt[tt[3]] = tt[4], qt >= dt) throw Error(tt[56]);
+                 if (Jt(jt[tt[42]] = bt[qt] & tt[27], qt++), (jt[tt[42]] & tt[53]) == tt[25]) return jt[tt[42]] & tt[24];
+                 throw Error(tt[57])
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3710` → after: `L3521-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3521-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3521-L3533) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3710)

```diff
-                 return wb[bb[0]] = bb[2], Ub(wb[bb[1]], 17) ^ Ub(wb[bb[1]], bb[49]) ^ tb(wb[bb[1]], bb[48])
+                 if (Jt(jt[tt[3]] = tt[4], jt[tt[13]] = tt[43], jt[tt[1]] = tt[43], jt[tt[20]] = tt[43], jt[tt[5]] = tt[43], jt[tt[42]] = tt[43]), qt > dt) throw Error(tt[56]);
+                 if (qt == dt) return tt[2];
+                 if (Jt(jt[tt[13]] = bt[qt] & tt[27], qt++), (jt[tt[13]] & tt[25]) == tt[4]) return jt[tt[13]];
+                 if ((jt[tt[13]] & tt[28]) == tt[53]) {
+                   if (Jt(jt[tt[1]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[52]) << tt[21] | jt[tt[1]]), jt[tt[42]] >= tt[25]) return jt[tt[42]];
+                   throw Error(tt[57])
+                 }
+                 if ((jt[tt[13]] & tt[54]) == tt[28]) {
+                   if (Jt(jt[tt[1]] = It(), jt[tt[20]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[17]) << tt[26] | jt[tt[1]] << tt[21] | jt[tt[20]]), jt[tt[42]] >= 2048) return Qt(jt[tt[42]]), jt[tt[42]];
+                   throw Error(tt[57])
+                 }
+                 if ((248 & jt[tt[13]]) == tt[54] && (Jt(jt[tt[1]] = It(), jt[tt[20]] = It(), jt[tt[5]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[32]) << tt[33] | jt[tt[1]] << tt[26] | jt[tt[20]] << tt[21] | jt[tt[5]]), jt[tt[42]] >= tt[49] && jt[tt[42]] <= 1114111)) return jt[tt[42]] … [truncated]
+                 throw Error("Invalid UTF-8 detected")
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3714-L3719` → after: `L3537-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3537-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3537-L3539) · [Before (L3714-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3714-L3719)

```diff
-                 var eb, Hb, pb, Vb, gb, lb, Lb, Ob, Ub, tb, hb, Xb;
-                 for (Ib(Mb[bb[0]] = bb[4], Mb[bb[4]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Mb[bb[5]] = new Array(bb[43])), Ib(Mb[bb[1]][Mb[bb[2]] >> bb[6]] |= bb[41] << bb[46] - Mb[bb[2]] % bb[45], Mb[bb[1]] … [truncated]
-                   for (Ib(eb = Mb[bb[4]][bb[1]], Hb = Mb[bb[4]][bb[2]], pb = Mb[bb[4]][bb[4]], Vb = Mb[bb[4]][bb[5]], gb = Mb[bb[4]][bb[8]], lb = Mb[bb[4]][bb[6]], Lb = Mb[bb[4]][bb[7]], Ob = Mb[bb[4]][bb[20]]), tb = bb[1]; tb < bb[43]; tb++) Ib(tb < bb[28] ? Mb[bb[5]][tb] = Mb[b … [truncated]
-                   Ib(Mb[bb[4]][bb[1]] = zb(eb, Mb[bb[4]][bb[1]]), Mb[bb[4]][bb[2]] = zb(Hb, Mb[bb[4]][bb[2]]), Mb[bb[4]][bb[4]] = zb(pb, Mb[bb[4]][bb[4]]), Mb[bb[4]][bb[5]] = zb(Vb, Mb[bb[4]][bb[5]]), Mb[bb[4]][bb[8]] = zb(gb, Mb[bb[4]][bb[8]]), Mb[bb[4]][bb[6]] = zb(lb, Mb[bb[4] … [truncated]
-                 }
-                 return Mb[bb[4]]
+                 for (Jt(jt[tt[3]] = tt[1], bt = Wt(jt[tt[4]]), dt = bt.length, qt = tt[4], jt[tt[1]] = [], jt[tt[15]] = tt[43]);
+                   (jt[tt[15]] = Tt()) !== tt[2];) jt[tt[1]].push(jt[tt[15]]);
+                 return Dt(jt[tt[1]])
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3722-L3741` → after: `L3601-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3601-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3601-L3607) · [Before (L3722-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3722-L3741)

```diff
-               function zb(wb, Mb) {
-                 var eb = (wb & bb[50]) + (Mb & bb[50]);
-                 return (wb >> bb[28]) + (Mb >> bb[28]) + (eb >> bb[28]) << bb[28] | eb & bb[50]
-               }
-               return Ib(wb[bb[0]] = bb[1], wb[bb[9]] = bb[1], wb[bb[2]] = ""), wb[bb[23]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800791 … [truncated]
-                 hex: function(...wb) {
-                   return wb[bb[0]] = bb[2], pb(function(...wb) {
-                     return wb[bb[0]] = bb[2], Ob(hb(Lb(wb[bb[1]]), wb[bb[1]].length * bb[27]))
-                   }(gb(wb[bb[1]])))
-                 },
-                 b64: Mb,
-                 any: eb,
-                 hex_hmac: function(...wb) {
-                   return wb[bb[0]] = bb[4], pb(Hb(gb(wb[bb[1]]), gb(wb[bb[2]])))
-                 },
-                 b64_hmac: Mb,
- ... (4 more removed lines; see GitHub link above)
+       function Jt() {
+         Jt = function() {}
+       }
+       Uq = () => {
+         if ((tt[4], sq[tt[67]])(), Ct(navigator, dt) !== tt[43]) {
+           function bt(...jt) {
+             jt[tt[3]] = tt[4]
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3743` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3743)

```diff
-           return "JP1KJr" in wb && Ub(), Vb
+           return "O3pMyq" in jt && bt(), Kt
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3745` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3745)

```diff
-         return gb
+         return Ct(window, qt) === tt[43] ? Wt : Dt
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751-L3817` → after: `L3642-L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3642-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642-L3671) · [Before (L3751-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751-L3817)

```diff
-             } = await Promise[bb[14] + bb[13]]()[bb[15]]((() => ("ZlAbxa" in wb && function() {
-               ! function(...wb) {
-                 function Mb(...wb) {
-                   for (Ib(wb[bb[0]] = bb[2], wb[bb[2]] = [], wb[bb[10]] = bb[1], wb[bb[51]] = wb[bb[1]].length, wb[bb[8]] = bb[17], wb[bb[6]] = bb[17]); wb[bb[10]] < wb[bb[51]];) Ib(wb[bb[8]] = wb[bb[1]].charCodeAt(wb[bb[10]]++), wb[bb[8]] >= bb[52] && wb[bb[8]] <= bb[53] && wb[b … [truncated]
-                   return wb[bb[2]]
-                 }
- 
-                 function eb(...Mb) {
-                   for (Ib(Mb[bb[0]] = bb[2], Mb[bb[9]] = Mb[bb[1]].length, Mb[bb[10]] = -bb[2], Mb[bb[5]] = bb[17], Mb[bb[24]] = ""); ++Mb[bb[10]] < Mb[bb[9]];) Mb[bb[5]] = Mb[bb[1]][Mb[bb[10]]], Mb[bb[5]] > bb[50] && Ib(Mb[bb[5]] -= bb[55], Mb[bb[24]] += wb[bb[2]](Mb[bb[5]] >>>  … [truncated]
-                   return Mb[bb[24]]
-                 }
- 
-                 function Hb(...wb) {
-                   if (wb[bb[0]] = bb[2], wb[bb[1]] >= bb[52] && wb[bb[1]] <= bb[56]) throw Error("Lone surrogate U+" + wb[bb[1]].toString(bb[28]).toUpperCase() + " is not a scalar value")
-                 }
- 
- ... (51 more removed lines; see GitHub link above)
+             } = await Promise[tt[58] + tt[42]]()[tt[59]](((...dt) => (dt[tt[3]] = tt[4], "ZMbBlgN" in jt && function(...jt) {
+               var bt;
+               Jt(jt[tt[3]] = tt[4], bt = function(...jt) {
+                 Jt(jt[tt[3]] = tt[1], this.EJ = jt[tt[4]], this.length = tt[4], this.map = {}, this.head = tt[77], this.tail = tt[77])
+               }, bt.prototype.get = function(...jt) {
+                 var bt;
+                 return Jt(jt[tt[3]] = tt[1], bt = this.map[jt[tt[4]]]), bt ? (this.remove(bt), this.insert(bt.key, bt.val), bt.val) : -tt[1]
+               }, bt.prototype.put = function(...jt) {
+                 Jt(jt[tt[3]] = tt[0], this.map[jt[tt[4]]] ? (this.remove(this.map[jt[tt[4]]]), this.insert(jt[tt[4]], jt[tt[1]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(jt[tt[4]], jt[tt[1]])) : (this.insert(jt[tt[4]], jt[tt[1]]), this.length++))
+               }, bt.prototype.remove = function(...jt) {
+                 Jt(jt[tt[3]] = tt[1], jt[tt[1]] = jt[tt[4]].prev, jt[tt[15]] = jt[tt[4]].next), jt[tt[15]] && (jt[tt[15]].prev = jt[tt[1]]), jt[tt[1]] && (jt[tt[1]].next = jt[tt[15]]), this.head === jt[tt[4]] && (this.head = jt[tt[15]]), this.tail === jt[tt[4]] && (this.tail = jt … [truncated]
+               }, bt.prototype.insert = function(tt, jt) {
+                 var bt = new List(tt, jt);
+                 Jt(this.tail ? (this.tail.next = bt, bt.prev = this.tail, this.tail = bt) : (this.tail = bt, this.head = bt), this.map[tt] = bt)
+               }, console.log(bt))
+             }(), bt(1940))));
+ ... (14 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3820` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3674) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3820)

```diff
-           }, bb[1]))), 8e3)
+           }, tt[4]))), 8e3)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3822` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3676) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3822)

```diff
-           console.error(bb[72] + bb[73] + "post failed:", eb)
+           console.error("Block image post failed:", Kt)
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3826` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3680) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3826)

```diff
-     var JH = Mb(42545);
+     var xq = bt(42714);
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3832-L3834` → after: `L3686-L3688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3686-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3686-L3688) · [Before (L3832-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3832-L3834)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const Vb = null !== (Hb = pb.fetch) && void 0 !== Hb ? Hb : fetch;
-         this.seat = (0, pe.g)(bb.endpoint, bb.roomName, bb.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const Wt = null !== (qt = Kt.fetch) && void 0 !== qt ? qt : fetch;
+         this.seat = (0, Kd.h)(tt.endpoint, tt.roomName, tt.joinOptions, {
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3855` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3709) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855)

```diff
-         (0, Tw.r)(bb);
+         (0, wj.t)(tt);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3867` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3721) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3867)

```diff
-           if ((0, Tw.r)(bb), !wb) throw Hb;
+           if ((0, wj.t)(tt), !jt) throw qt;
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3872` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3726) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3872)

```diff
-         if ((0, Tw.r)(bb), !(this.ageMs() > SH)) return this.use = "taken", eb;
+         if ((0, wj.t)(tt), !(this.ageMs() > hq)) return this.use = "taken", dt;
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3880` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734) · [Before (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880)

```diff
-           if (!(Mb instanceof ww.k) || Mb.code !== eb.b.duplicateLobbyNameError.code || 0 === Hb) throw Mb;
+           if (!(bt instanceof bj.l) || bt.code !== dt.b.duplicateLobbyNameError.code || 0 === qt) throw bt;
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3892` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3746) · [Before (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3892)

```diff
-           fW: Math.round(this.ageMs())
+           pG: Math.round(this.ageMs())
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3901` → after: `L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3755) · [Before (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3901)

```diff
-         const wb = null !== (bb = this.answeredAt) && void 0 !== bb ? bb : {
+         const jt = null !== (tt = this.answeredAt) && void 0 !== tt ? tt : {
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3912` → after: `L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3766) · [Before (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3912)

```diff
-         (0, Tw.l)(this.follow.controller, bb)
+         (0, wj.k)(this.follow.controller, tt)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3915` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3769) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3915)

```diff
-     var vH = Mb(42619);
+     var Pq = bt(42779);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3943` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3797) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943)

```diff
-         if (bb === RM.Wd.Retire) return void(eb && !eb.gone && (this.endWorker(wb), eb.started = !1, this.giveUp(wb, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (tt === Ob.ee.Retire) return void(dt && !dt.gone && (this.endWorker(jt), dt.started = !1, this.giveUp(jt, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3948` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3802) · [Before (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3948)

```diff
-         bb === RM.Wd.Mesh && eb.heapRetries > 0 && (eb.heapRetries--, Vb = this.pooled(pb, !0)), Vb ??= this.buffer(pb), new Uint8Array(Vb, 0, pb).set(Mb), Hb.postMessage({
+         tt === Ob.ee.Mesh && dt.heapRetries > 0 && (dt.heapRetries--, Wt = this.pooled(Kt, !0)), Wt ??= this.buffer(Kt), new Uint8Array(Wt, 0, Kt).set(bt), qt.postMessage({
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3998` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L3998)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${bb} did not start`, pb), void this.start(bb)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${tt} did not start`, Kt), void this.start(tt)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4017` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871) · [Before (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4017)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${bb} could not be sent the module`, pb), Hb.terminate(), wb.worker = null, void this.start(bb)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${tt} could not be sent the module`, Kt), qt.terminate(), jt.worker = null, void this.start(tt)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4019-L4020` → after: `L3873-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3873-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3873-L3874) · [Before (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4019-L4020)

```diff
-         wb.watch = new vH.h(vH.d, (wb => {
-           this.lose(bb, (0, vH.k)(wb), (() => {
+         jt.watch = new Pq.l(Pq.e, (jt => {
+           this.lose(tt, (0, Pq.o)(jt), (() => {
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4029` → after: `L3883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3883) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4029)

```diff
-             qH(Mb), Mb.started = !0, this.options.write(0, RM.Td.WorkerStarted, 0, bb, 0, QH);
+             Xq(bt), bt.started = !0, this.options.write(0, Ob.be.WorkerStarted, 0, tt, 0, uq);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4039` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3893) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039)

```diff
-             const eb = wb.status === RM.ub.Trapped;
+             const dt = jt.status === Ob.Hb.Trapped;
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4042` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3896) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4042)

```diff
-               else if (Mb.startsWithoutResult = 0, Mb.trapsWithoutResult = 0, wb.status === RM.ub.Refused) {
+               else if (bt.startsWithoutResult = 0, bt.trapsWithoutResult = 0, jt.status === Ob.Hb.Refused) {
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4049` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3903) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049)

```diff
-                 this.countFailedJob(ZM.b.test(Mb), "light_refused_input", Mb), this.logRefusal(bb, Mb)
+                 this.countFailedJob(cb.d.test(bt), "light_refused_input", bt), this.logRefusal(tt, bt)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4051` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3905) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051)

```diff
-               wb.status === RM.ub.HeapRefused && (Mb.heapRetries = Math.min(Mb.heapRetries + 1, 4), this.logHeapRefusal(bb))
+               jt.status === Ob.Hb.HeapRefused && (bt.heapRetries = Math.min(bt.heapRetries + 1, 4), this.logHeapRefusal(tt))
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4053` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907) · [Before (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4053)

```diff
-             if (this.options.write(wb.jobId, RM.Td.JobResult, wb.status, bb, wb.workerUs, new Uint8Array(wb.bytes, 0, wb.len)), this.recycle(wb.bytes), wb.spare && this.recycle(wb.spare), !eb) break;
+             if (this.options.write(jt.jobId, Ob.be.JobResult, jt.status, tt, jt.workerUs, new Uint8Array(jt.bytes, 0, jt.len)), this.recycle(jt.bytes), jt.spare && this.recycle(jt.spare), !dt) break;
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4055` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3909) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055)

```diff
-               this.lose(bb, `the tables trapped its wasm: ${wb.trap}`);
+               this.lose(tt, `the tables trapped its wasm: ${jt.trap}`);
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4060` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4060)

```diff
-             Mb.gone ||= Hb, this.lose(bb, `a job trapped its wasm: ${wb.trap}`), Hb && this.giveUp(bb, `trapped ${Mb.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             bt.gone ||= qt, this.lose(tt, `a job trapped its wasm: ${jt.trap}`), qt && this.giveUp(tt, `trapped ${bt.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4075-L4076` → after: `L3929-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929-L3930) · [Before (L4075-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4075-L4076)

```diff
-         const eb = (null !== (Mb = this.refusals.get(wb)) && void 0 !== Mb ? Mb : 0) + 1;
-         this.refusals.set(wb, eb), (0, Le.A)(eb) && console.warn(`[bloxd-wasm-client] meshing worker ${bb} refused a chunk (${eb} so far for this reason): ${wb}`)
+         const dt = (null !== (bt = this.refusals.get(jt)) && void 0 !== bt ? bt : 0) + 1;
+         this.refusals.set(jt, dt), (0, Cd.w)(dt) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} refused a chunk (${dt} so far for this reason): ${jt}`)
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4079` → after: `L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3933) · [Before (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4079)

```diff
-         this.heapRefusals++, (0, Le.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${bb} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Cd.w)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4086` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3940) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4086)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${bb} ${wb}: giving up on it`), this.slots.every((bb => bb.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${tt} ${jt}: giving up on it`), this.slots.every((tt => tt.gone))) {
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4094` → after: `L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3948) · [Before (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4094)

```diff
-               return `worker ${wb} ${null!==(Mb=null===(eb=bb.goneFor)||void 0===eb?void 0:eb.why)&&void 0!==Mb?Mb:"went"}`
+               return `worker ${jt} ${null!==(bt=null===(dt=tt.goneFor)||void 0===dt?void 0:dt.why)&&void 0!==bt?bt:"went"}`
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4096` → after: `L3950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950) · [Before (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4096)

```diff
-           this.options.fail(1 === bb.size ? Mb : `no meshing worker is left (${wb.join(", ")})`)
+           this.options.fail(1 === tt.size ? bt : `no meshing worker is left (${jt.join(", ")})`)
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4100` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3954) · [Before (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4100)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${bb} was lost: ${wb}`), this.endWorker(bb), this.stopped || (Mb ? Mb() : this.options.onWorkerLost(wb), this.tellLost(bb), this.start(bb))
+         console.warn(`[bloxd-wasm-client] meshing worker ${tt} was lost: ${jt}`), this.endWorker(tt), this.stopped || (bt ? bt() : this.options.onWorkerLost(jt), this.tellLost(tt), this.start(tt))
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3963) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-         wb.started && (wb.started = !1, this.options.write(0, RM.Td.WorkerLost, 0, bb, 0, QH))
+         jt.started && (jt.started = !1, this.options.write(0, Ob.be.WorkerLost, 0, tt, 0, uq))
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4113` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3967) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4113)

```diff
-         return null !== (wb = this.pooled(bb)) && void 0 !== wb ? wb : new ArrayBuffer(Math.max(16384, bb))
+         return null !== (jt = this.pooled(tt)) && void 0 !== jt ? jt : new ArrayBuffer(Math.max(16384, tt))
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4135-L4141` → after: `L3989-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3989-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3989-L3995) · [Before (L4135-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4135-L4141)

```diff
-     var aH = Mb(37764),
-       iH = Mb(42437),
-       uH = Mb(42622),
-       dH = Mb(42631),
-       PH = (Mb(42406), Mb(37446)),
-       nH = Mb(42633),
-       yH = Mb(42515);
+     var Eq = bt(37981),
+       Fq = bt(42607),
+       yq = bt(42783),
+       Lq = bt(42788),
+       kq = (bt(42576), bt(37597)),
+       fq = bt(42791),
+       wq = bt(42678);
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4168` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4022) · [Before (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168)

```diff
-         this.session = bb, this.sources = wb, this.warn = Mb, this.load = eb, this.nextPoll = 0, this.BC = !1, this.warned = new Set
+         this.session = tt, this.sources = jt, this.warn = bt, this.load = dt, this.nextPoll = 0, this.iI = !1, this.warned = new Set
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4179` → after: `L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4033) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4179)

```diff
-         this.BC = !0
+         this.iI = !0
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4185` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4185)

```diff
-           if (lb = await this.sources.blockImageUrl(bb), null === lb) throw new Error(`block image ${bb} has no URL`);
+           if (Qt = await this.sources.blockImageUrl(tt), null === Qt) throw new Error(`block image ${tt} has no URL`);
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4189-L4190` → after: `L4043-L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4043-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4043-L4044) · [Before (L4189-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189-L4190)

```diff
-           const wb = null !== (Lb = lb) && void 0 !== Lb ? Lb : `block image ${bb}`;
-           this.warned.has(wb) || (this.warned.add(wb), this.warn(`sun shadow plane texture ${wb} didn't load: its blocks cast no shadow`, Ib))
+           const jt = null !== (Ct = Qt) && void 0 !== Ct ? Ct : `block image ${tt}`;
+           this.warned.has(jt) || (this.warned.add(jt), this.warn(`sun shadow plane texture ${jt} didn't load: its blocks cast no shadow`, Jt))
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4192-L4203` → after: `L4046-L4057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4046-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046-L4057) · [Before (L4192-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4192-L4203)

```diff
-         this.BC || this.session.setSunShadowTexture(bb, wb, null !== (Mb = null === (eb = gb) || void 0 === eb ? void 0 : eb.width) && void 0 !== Mb ? Mb : 0, null !== (Hb = null === (pb = gb) || void 0 === pb ? void 0 : pb.height) && void 0 !== Hb ? Hb : 0, null === (Vb = gb) || … [truncated]
-       }
-     }
-     var bp = Mb(37530),
-       wp = Mb(42493),
-       Mp = Mb(42635),
-       ep = Mb(42640),
-       Hp = Mb(42502),
-       pp = Mb(42509),
-       Vp = Mb(35370),
-       gp = Mb(35221),
-       lp = Mb(42654);
+         this.iI || this.session.setSunShadowTexture(tt, jt, null !== (bt = null === (dt = Dt) || void 0 === dt ? void 0 : dt.width) && void 0 !== bt ? bt : 0, null !== (qt = null === (Kt = Dt) || void 0 === Kt ? void 0 : Kt.height) && void 0 !== qt ? qt : 0, null === (Wt = Dt) || … [truncated]
+       }
+     }
+     var bK = bt(37701),
+       dK = bt(42659),
+       qK = bt(42796),
+       KK = bt(42801),
+       WK = bt(42666),
+       DK = bt(42671),
+       aK = bt(35510),
+       QK = bt(35330),
+       CK = bt(42817);
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4206-L4208` → after: `L4060-L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4060-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4060-L4062) · [Before (L4206-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206-L4208)

```diff
-     const Op = new Set([...gp.b, "sceneDownload"]);
-     var Up = Mb(42422),
-       tp = Mb(42528);
+     const pK = new Set([...QK.d, "sceneDownload"]);
+     var IK = bt(42587),
+       TK = bt(42692);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4260` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4114) · [Before (L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4260)

```diff
-     var Bp = Mb(42662);
+     var iK = bt(42819);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4266` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4120) · [Before (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4266)

```diff
-         aux: RM.bc.AdStart | (bb ? RM.bc.PreventMovement : 0),
+         aux: Ob.oc.AdStart | (tt ? Ob.oc.PreventMovement : 0),
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4270-L4271` → after: `L4124-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4124-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124-L4125) · [Before (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4270-L4271)

```diff
-     var zp = Mb(4139),
-       Xp = Mb(332);
+     var BK = bt(4012),
+       YK = bt(287);
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4273` → after: `L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4127) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4273)

```diff
-     var jp = Mb(42665);
+     var vK = bt(42824);
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4292-L4293` → after: `L4146-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4146-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4146-L4147) · [Before (L4292-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4292-L4293)

```diff
-           own: bb.includes(Ee.b),
-           oneShot: bb.includes(Ee.c)
+           own: tt.includes(nd.d),
+           oneShot: tt.includes(nd.h)
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4303` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4157) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4303)

```diff
-         })), this.channel = (null !== (wb = bb.openChannel) && void 0 !== wb ? wb : Ee.s)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (jt = tt.openChannel) && void 0 !== jt ? jt : nd.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4315-L4316` → after: `L4169-L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4169-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4169-L4170) · [Before (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4315-L4316)

```diff
-           })).catch((bb => (null !== wb && (0, Ee.p)(wb), Mb(bb), null)))
-         }((() => this.host.load(wb).then((bb => (bb.setGamePackConfirm(this.confirm), this.landed = bb, bb)))), wb ? this.host.store : null, this.host.bO), this.landRequest(this.requested), this.requested
+           })).catch((tt => (null !== jt && (0, nd.s)(jt), bt(tt), null)))
+         }((() => this.host.load(jt).then((tt => (tt.setGamePackConfirm(this.confirm), this.landed = tt, tt)))), jt ? this.host.store : null, this.host.KJ), this.landRequest(this.requested), this.requested
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4324` → after: `L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4178) · [Before (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4324)

```diff
-           return null !== (bb = this.requested) && void 0 !== bb ? bb : null
+           return null !== (tt = this.requested) && void 0 !== tt ? tt : null
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4332-L4336` → after: `L4186-L4190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4186-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186-L4190) · [Before (L4332-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4332-L4336)

```diff
-     var rp = Mb(37402);
-     const Rp = 216 * rp.c,
-       Dp = 92 * rp.b,
-       cp = 64 * rp.c,
-       Yp = 16 * rp.c;
+     var SK = bt(37544);
+     const MK = 216 * SK.g,
+       HK = 92 * SK.e,
+       cK = 64 * SK.g,
+       sK = 16 * SK.g;
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4340` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4340)

```diff
-       return null !== (bb = null === (wb = performance.memory) || void 0 === wb ? void 0 : wb.Im) && void 0 !== bb ? bb : null
+       return null !== (tt = null === (jt = performance.memory) || void 0 === jt ? void 0 : jt.fR) && void 0 !== tt ? tt : null
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4350` → after: `L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4204) · [Before (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4350)

```diff
-           Hb = Math.max(null !== (wb = this.reads.jsHeapBytes()) && void 0 !== wb ? wb : 0, cp),
+           qt = Math.max(null !== (jt = this.reads.jsHeapBytes()) && void 0 !== jt ? jt : 0, cK),
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4376` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4230) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4376)

```diff
-         return null === bb ? null : `estimate ${(0,rp.h)(bb.totalBytes)} MiB of budget ${null===wb?"none":(0,rp.h)(wb)}: wasm ${(0,rp.h)(bb.wasmBytes)} js ${(0,rp.h)(bb.jsHeapBytes)} gpu ${(0,rp.h)(bb.gpuBytes)} chunks ${bb.storedChunks}`
+         return null === tt ? null : `estimate ${(0,SK.m)(tt.totalBytes)} MiB of budget ${null===jt?"none":(0,SK.m)(jt)}: wasm ${(0,SK.m)(tt.wasmBytes)} js ${(0,SK.m)(tt.jsHeapBytes)} gpu ${(0,SK.m)(tt.gpuBytes)} chunks ${tt.storedChunks}`
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4385-L4386` → after: `L4239-L4240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4239-L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4239-L4240) · [Before (L4385-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4385-L4386)

```diff
-             footprintMiB: Number((0, rp.h)(bb.totalBytes)),
-             gpuMiB: Number((0, rp.h)(bb.gpuBytes)),
+             footprintMiB: Number((0, SK.m)(tt.totalBytes)),
+             gpuMiB: Number((0, SK.m)(tt.gpuBytes)),
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4389` → after: `L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4243) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4389)

```diff
-           footprintBudgetMiB: null === wb ? -1 : Number((0, rp.h)(wb))
+           footprintBudgetMiB: null === jt ? -1 : Number((0, SK.m)(jt))
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4393-L4397` → after: `L4247-L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4247-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4247-L4251) · [Before (L4393-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4393-L4397)

```diff
-     var Ap = Mb(4060),
-       Wp = Mb(5363),
-       Jp = Mb(37593),
-       Sp = Mb(39197);
-     const Np = DM.mb + 1,
+     var UK = bt(3942),
+       GK = bt(5269),
+       xK = bt(37775),
+       hK = bt(39442);
+     const ZK = Sb.cb + 1,
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4401` → after: `L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4255) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4401)

```diff
-         this.log = bb, this.take = wb, this.dg = [], this.unshown = new Map, this.latest = new Map
+         this.log = tt, this.take = jt, this.ED = [], this.unshown = new Map, this.latest = new Map
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4405-L4408` → after: `L4259-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4259-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4259-L4262) · [Before (L4405-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4405-L4408)

```diff
-         Mb.length >= DM.jb && Mb[0] > 0 && (0, Ap.j)("remesh", `${Mb[0]} core records lost to a full log`);
-         const eb = this.dg;
-         for (let Hb = DM.jb; Hb + DM.mb <= Mb.length; Hb += DM.mb) {
-           for (let bb = Hb; bb < Hb + DM.mb; bb++) eb.push(Mb[bb]);
+         bt.length >= Sb._ && bt[0] > 0 && (0, UK.k)("remesh", `${bt[0]} core records lost to a full log`);
+         const dt = this.ED;
+         for (let qt = Sb._; qt + Sb.cb <= bt.length; qt += Sb.cb) {
+           for (let tt = qt; tt < qt + Sb.cb; tt++) dt.push(bt[tt]);
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4418` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4272) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4418)

```diff
-         const eb = this.dg,
+         const dt = this.ED,
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4421` → after: `L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4275) · [Before (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4421)

```diff
-           Vb = eb[bb + DM.mb];
+           Wt = dt[tt + Sb.cb];
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4423` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4277) · [Before (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423)

```diff
-           case DM.Lb.Edit:
+           case Sb.Eb.Edit:
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4426-L4427` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4280-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4280-L4281) · [Before (L4426-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4426-L4427)

```diff
-           case DM.Lb.Sent:
-             this.latest.set(Hb, pb), this.log.sent(Hb, pb, eb[bb + 5], eb[bb + 6], eb[bb + 7], null !== (Mb = this.unshown.get(Hb)) && void 0 !== Mb ? Mb : Sp.e, Vb);
+           case Sb.Eb.Sent:
+             this.latest.set(qt, Kt), this.log.sent(qt, Kt, dt[tt + 5], dt[tt + 6], dt[tt + 7], null !== (bt = this.unshown.get(qt)) && void 0 !== bt ? bt : hK.e, Wt);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4429` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4283) · [Before (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4429)

```diff
-           case DM.Lb.Done: {
+           case Sb.Eb.Done: {
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4435` → after: `L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4289) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4435)

```diff
-           case DM.Lb.Failed: {
+           case Sb.Eb.Failed: {
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4440` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4294) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4440)

```diff
-           case DM.Lb.Shown:
+           case Sb.Eb.Shown:
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4443` → after: `L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4297) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4443)

```diff
-           case DM.Lb.Replaced:
+           case Sb.Eb.Replaced:
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4446` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4300) · [Before (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4446)

```diff
-           case DM.Lb.Emptied:
+           case Sb.Eb.Emptied:
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4450` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4304) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4450)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${eb[bb]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${dt[tt]}`)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4462-L4463` → after: `L4316-L4317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4316-L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4316-L4317) · [Before (L4462-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4462-L4463)

```diff
-     var qp = Mb(4593),
-       ap = Mb(41118);
+     var XK = bt(4451),
+       EK = bt(41219);
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4469` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4323) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4469)

```diff
-         this.options = bb, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.dg = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = tt, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ED = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4472-L4473` → after: `L4326-L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4326-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4326-L4327) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4472-L4473)

```diff
-         if (!(this.gone || null === this.worker && null === this.dg))
-           if (bb === RM.Wd.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.ED))
+           if (tt === Ob.ee.WorldgenSeed) {
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4484` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4338) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4484)

```diff
-           } else if (bb === RM.Wd.Generate) {
+           } else if (tt === Ob.ee.Generate) {
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4486-L4487` → after: `L4340-L4341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4340-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4340-L4341) · [Before (L4486-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4486-L4487)

```diff
-           const bb = new DataView(wb.buffer, wb.byteOffset, RM.Od),
-             eb = null !== (Mb = this.pool.pop()) && void 0 !== Mb ? Mb : new ArrayBuffer(8192);
+           const tt = new DataView(jt.buffer, jt.byteOffset, Ob.Xd),
+             dt = null !== (bt = this.pool.pop()) && void 0 !== bt ? bt : new ArrayBuffer(8192);
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4502` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4356) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4502)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, RM.Td.WorldgenStarted, 0, 0, Pp)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Ob.be.WorldgenStarted, 0, 0, LK)))
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4510` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4364) · [Before (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4510)

```diff
-         null !== this.dg ? this.dg.push({
+         null !== this.ED ? this.ED.push({
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4519` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4519)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.dg ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ED ??= [])
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4543` → after: `L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4397) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4543)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Hb), this.lastLoss = `it did not start (${String(Hb)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", qt), this.lastLoss = `it did not start (${String(qt)})`, void this.start()
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4557` → after: `L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4411) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4557)

```diff
-             gO: eb.e.gO
+             VJ: dt.e.VJ
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4560` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4414) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Hb), this.lastLoss = `it could not be sent the module (${String(Hb)})`, Mb.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", qt), this.lastLoss = `it could not be sent the module (${String(qt)})`, bt.terminate(), this.worker = null, void this.start()
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4562-L4563` → after: `L4416-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4416-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4416-L4417) · [Before (L4562-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4562-L4563)

```diff
-         this.watch = new vH.h(vH.f, (bb => {
-           this.lose((0, vH.k)(bb), (() => {
+         this.watch = new Pq.l(Pq.i, (tt => {
+           this.lose((0, Pq.o)(tt), (() => {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4572` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4426) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4572)

```diff
-             const wb = this.dg;
+             const jt = this.ED;
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4574` → after: `L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4428) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4574)

```diff
-               this.coreWaits = !1, this.options.write(0, RM.Td.WorldgenStarted, 0, 0, Pp);
+               this.coreWaits = !1, this.options.write(0, Ob.be.WorldgenStarted, 0, 0, LK);
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4577` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4431) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4577)

```diff
-             this.dg = null;
+             this.ED = null;
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4593` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4447) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4593)

```diff
-             this.generated = !0, wb.status !== RM.ub.Trapped && (this.startsWithoutResult = 0), this.options.write(wb.ticket, RM.Td.WorldgenResult, wb.status, wb.workerUs, new Uint8Array(wb.bytes, 0, wb.len)), this.recycle(wb.bytes), wb.spare && this.recycle(wb.spare)
+             this.generated = !0, jt.status !== Ob.Hb.Trapped && (this.startsWithoutResult = 0), this.options.write(jt.ticket, Ob.be.WorldgenResult, jt.status, jt.workerUs, new Uint8Array(jt.bytes, 0, jt.len)), this.recycle(jt.bytes), jt.spare && this.recycle(jt.spare)
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4597` → after: `L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4451) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4597)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${bb}`), this.lastLoss = bb, this.endWorker(), this.gone || (wb ? wb() : this.options.onWorkerLost(bb, this.generated), this.dropHeld(), this.dg = null, this.options.write(0, RM.Td.WorldgenLost, RM._d.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${tt}`), this.lastLoss = tt, this.endWorker(), this.gone || (jt ? jt() : this.options.onWorkerLost(tt, this.generated), this.dropHeld(), this.ED = null, this.options.write(0, Ob.be.WorldgenLost, Ob.he.Lost,  … [truncated]
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4600` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4454) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4600)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, RM.Td.WorldgenLost, RM._d.Gone, 0, Pp)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Ob.be.WorldgenLost, Ob.he.Gone, 0, LK)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4607` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4461) · [Before (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607)

```diff
-         if (null !== this.dg) {
+         if (null !== this.ED) {
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4611-L4612` → after: `L4465-L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4465-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4465-L4466) · [Before (L4611-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4611-L4612)

```diff
-             of this.dg) "generate" === bb.type && this.recycle(bb.bytes);
-           this.dg.length = 0
+             of this.ED) "generate" === tt.type && this.recycle(tt.bytes);
+           this.ED.length = 0
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4619-L4623` → after: `L4473-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4473-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4473-L4477) · [Before (L4619-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4619-L4623)

```diff
-     var yp = Mb(38971),
-       op = Mb(2501),
-       Tp = Mb(42330),
-       kp = Mb(42673),
-       bV = Mb(42457);
+     var fK = bt(39216),
+       wK = bt(2442),
+       AK = bt(42508),
+       tW = bt(42828),
+       jW = bt(42628);
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4668` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4522) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4668)

```diff
-       const Hb = (0, YH.l)(YH.W, gV, [eb]),
+       const qt = (0, sq.k)(sq.W, aW, [dt]),
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4692` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4546) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4692)

```diff
-         lb = (0, YH.l)(YH.W, eb, [bb]);
+         Qt = (0, sq.k)(sq.W, dt, [tt]);
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4694` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4694)

```diff
-         const Mb = (0, YH.l)(YH.W, Hb, [lb[0]]),
+         const bt = (0, sq.k)(sq.W, qt, [Qt[0]]),
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4699-L4701` → after: `L4553-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4553-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4553-L4555) · [Before (L4699-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699-L4701)

```diff
-             wb = (0, YH.l)(YH.W, wV, [lb[0]]),
-             eb = null !== (0, YH.l)(YH.W, MV, [bb]) ? bb : null === wb ? null : wb[1],
-             Hb = null === eb ? null : (0, YH.l)(YH.W, pb, [eb]);
+             jt = (0, sq.k)(sq.W, bW, [Qt[0]]),
+             dt = null !== (0, sq.k)(sq.W, dW, [tt]) ? tt : null === jt ? null : jt[1],
+             qt = null === dt ? null : (0, sq.k)(sq.W, Kt, [dt]);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4704` → after: `L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4558) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4704)

```diff
-         null !== Mb && (null === Vb ? Vb = Mb[0] : null === gb && Mb[0] !== Vb && (gb = Mb[0])), lb = (0, YH.l)(YH.W, eb, [bb])
+         null !== bt && (null === Wt ? Wt = bt[0] : null === Dt && bt[0] !== Wt && (Dt = bt[0])), Qt = (0, sq.k)(sq.W, dt, [tt])
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4706` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560) · [Before (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4706)

```diff
-       return null !== (Mb = gb) && void 0 !== Mb ? Mb : null === Vb ? "none" : "own"
+       return null !== (bt = Dt) && void 0 !== bt ? bt : null === Wt ? "none" : "own"
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4711-L4712` → after: `L4565-L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4565-L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4565-L4566) · [Before (L4711-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4711-L4712)

```diff
-       const Mb = (0, YH.l)(YH.W, OV, [wb]);
-       return null === Mb ? bb : bb + ":" + Mb[1] + ":" + Mb[2]
+       const bt = (0, sq.k)(sq.W, VW, [jt]);
+       return null === bt ? tt : tt + ":" + bt[1] + ":" + bt[2]
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4721` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4575) · [Before (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4721)

```diff
-         Vb = (0, YH.l)(YH.W, wb, [bb]);
+         Wt = (0, sq.k)(sq.W, jt, [tt]);
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4723-L4725` → after: `L4577-L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4577-L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4577-L4579) · [Before (L4723-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4723-L4725)

```diff
-         const gb = (0, YH.l)(YH.W, Mb, [Vb[0]]),
-           lb = null === gb ? (0, YH.l)(YH.W, wV, [Vb[0]]) : null,
-           Lb = null !== lb && null !== (0, YH.l)(YH.W, MV, [lb[1]]) && 0 !== eV(lb[1], "wasm:") ? lb[1] : null;
+         const Dt = (0, sq.k)(sq.W, bt, [Wt[0]]),
+           Qt = null === Dt ? (0, sq.k)(sq.W, bW, [Wt[0]]) : null,
+           Ct = null !== Qt && null !== (0, sq.k)(sq.W, dW, [Qt[1]]) && 0 !== qW(Qt[1], "wasm:") ? Qt[1] : null;
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4752` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4606) · [Before (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4752)

```diff
-         Vb = (0, YH.l)(YH.W, wb, [bb])
+         Wt = (0, sq.k)(sq.W, jt, [tt])
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4766` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4620) · [Before (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4766)

```diff
-         for (let Hb = 0; Hb <= Mb; Hb++) wb ^= Hb === Mb ? bb.length : (0, YH.l)(YH.db, bb, [Hb]), wb = wb + (wb << 1) + (wb << 4) + (wb << 7) + (wb << 8) + (wb << 24) >>> 0;
+         for (let qt = 0; qt <= bt; qt++) jt ^= qt === bt ? tt.length : (0, sq.k)(sq.fb, tt, [qt]), jt = jt + (jt << 1) + (jt << 4) + (jt << 7) + (jt << 8) + (jt << 24) >>> 0;
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4795` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649) · [Before (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4795)

```diff
-                 case RM.lc.StackCheck:
+                 case Ob.Bc.StackCheck:
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4797` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4651) · [Before (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4797)

```diff
-                 case RM.lc.ConfirmMesh:
+                 case Ob.Bc.ConfirmMesh:
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4799` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4653) · [Before (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4799)

```diff
-                 case RM.lc.IndexPassReplaced:
+                 case Ob.Bc.IndexPassReplaced:
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4801` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4655) · [Before (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4801)

```diff
-                 case RM.lc.ProductSubChanged:
+                 case Ob.Bc.ProductSubChanged:
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4803-L4807` → after: `L4657-L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4657-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4657-L4661) · [Before (L4803-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4803-L4807)

```diff
-                 case RM.lc.RenderStatus:
-                   return wb.lI();
-                 case RM.lc.Held:
-                   return wb.dg();
-                 case RM.lc.PlayerKilledSubs:
+                 case Ob.Bc.RenderStatus:
+                   return jt.CC();
+                 case Ob.Bc.Held:
+                   return jt.ED();
+                 case Ob.Bc.PlayerKilledSubs:
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4809` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4663) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4809)

```diff
-                 case RM.eb: {
+                 case Ob.pb: {
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4811` → after: `L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4665) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4811)

```diff
-                   return null === Mb ? 0 : (0, YH.l)(YH.z, YH.ib, [Mb, new YH.b((0, YH.G)(bb()), eb, Hb)]).written
+                   return null === bt ? 0 : (0, sq.k)(sq.y, sq.lb, [bt, new sq.c((0, sq.F)(tt()), dt, qt)]).written
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4818` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4672) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818)

```diff
-             return RM.gc
+             return Ob.uc
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4825` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4679) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4825)

```diff
-         this.write = bb, this.flagsWritten = 0, this.written = (0, YH.p)(null)
+         this.write = tt, this.flagsWritten = 0, this.written = (0, sq.o)(null)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4833` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4687) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4833)

```diff
-         this.setFlags(wb | RM.h.Ready)
+         this.setFlags(jt | Ob.g.Ready)
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4697) · [Before (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843)

```diff
-         return this.write(RM.i.Flags, RM.h.OriginStackHit, RM.h.OriginStackHit)
+         return this.write(Ob.i.Flags, Ob.g.OriginStackHit, Ob.g.OriginStackHit)
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4860` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4714) · [Before (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4860)

```diff
-     const jV = ["length", 0, null, 1, 2, 68, "a", !1, 3, 5, void 0, 6, 4, 111, "b", "s", "c3RhY2", "cw==", 20, 122, 175, 141, "c", 92, 139, 1e5, 7, !0, 171, 60, "s=", "f", 237, 84, 80, "e", 152, "d", 8, "stack", "name", 223, 142, 61, 245, 188, 154, 10, "p", 247, 69, 115, "h", 39, … [truncated]
+     const NW = [1, "length", 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", 1e5, "stack", "name", 186, "a", 5, !1, 6, !0, 60, "s=", 4, "e", "f", "d", 10, "o", 84, 214, 27, "string", "q", 168, "functi", "on", "k", "b", "c", 136, 1023, 90, 61, 108, 65536, 55296, 56320, 229, 12, 63,  … [truncated]
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4868-L4876` → after: `L4722-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4722-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4722-L4724) · [Before (L4868-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4868-L4876)

```diff
-       let wb = arguments[jV[0]] > jV[3] && arguments[jV[3]] !== jV[10] ? arguments[jV[3]] : (...bb) => (bb[jV[0]] = jV[1], "la0YF0" in KV && function(...bb) {
-           rV(bb[jV[0]] = jV[1], bb[jV[14]] = function(...wb) {
-             return rV(wb[jV[0]] = jV[8], wb[jV[6]] = {}), wb[jV[4]].length !== wb[jV[1]].length + wb[jV[3]].length ? jV[7] : bb[jV[3]](wb[jV[1]], wb[jV[3]], wb[jV[4]], jV[1], jV[1], jV[1], wb[jV[6]])
-           }, bb[jV[3]] = function(...wb) {
-             return rV(wb[jV[0]] = jV[26], wb[jV[13]] = jV[7]), wb[jV[9]] >= wb[jV[4]].length ? jV[27] : wb[jV[11]]["" + wb[jV[8]] + wb[jV[12]] + wb[jV[9]]] !== jV[10] ? wb[jV[11]]["" + wb[jV[8]] + wb[jV[12]] + wb[jV[9]]] : (wb[jV[4]][wb[jV[9]]] === wb[jV[1]][wb[jV[8]]] && wb[jV[4 … [truncated]
-           }, console.log(bb[jV[14]]))
-         }(), jV[2]),
-         Mb = arguments[jV[0]] > jV[4] && arguments[jV[4]] !== jV[10] ? arguments[jV[4]] : jV[2],
-         eb = arguments[jV[0]] > jV[8] && arguments[jV[8]] !== jV[10] ? arguments[jV[8]] : "";
+       let jt = arguments[NW[1]] > NW[0] && arguments[NW[0]] !== NW[3] ? arguments[NW[0]] : () => NW[4],
+         bt = arguments[NW[1]] > NW[2] && arguments[NW[2]] !== NW[3] ? arguments[NW[2]] : NW[4],
+         dt = arguments[NW[1]] > NW[5] && arguments[NW[5]] !== NW[3] ? arguments[NW[5]] : "";
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4878-L4883` → after: `L4726-L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4726-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4726-L4731) · [Before (L4878-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4878-L4883)

```diff
-         pb = (0, YH[jV[15]])("RXJyb3" + jV[73]),
-         Vb = (0, YH[jV[15]])(jV[16] + jV[30]),
-         gb = (0, YH[jV[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         Lb = (0, YH[jV[15]])(jV[16] + "tUcmFjZUxpbWl0"),
-         Ib = (0, YH[jV[15]])("bmF0aXZl"),
-         Ob = [(0, YH[jV[15]])("bWFpbi5qcw=="), (0, YH[jV[15]])("aW5kZXguanM="), (0, YH[jV[15]])("dXNlcnNjcmlwdA=="), (0, YH[jV[15]])("Y29udGVudC5q" + jV[17]), (0, YH[jV[15]])("b3B0aW9ucy5q" + jV[17]), (0, YH[jV[15]])("cG9wdXAuanM="), (0, YH[jV[15]])("LnVzZXIuanM="), (0, YH[jV[15] … [truncated]
+         Kt = (NW[6], sq[NW[7]])("RXJyb3" + NW[78]),
+         Wt = (NW[6], sq[NW[7]])(NW[8] + NW[20]),
+         Dt = (NW[6], sq[NW[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         Ct = (NW[6], sq[NW[7]])(NW[8] + "tUcmFjZUxpbWl0"),
+         Jt = (NW[6], sq[NW[7]])("bmF0aXZl"),
+         Vt = [(NW[6], sq[NW[7]])("bWFpbi5qcw=="), (NW[6], sq[NW[7]])("aW5kZXguanM="), (NW[6], sq[NW[7]])("dXNlcnNjcmlwdA=="), (NW[6], sq[NW[7]])("Y29udGVudC5q" + NW[9]), (NW[6], sq[NW[7]])("b3B0aW9ucy5q" + NW[9]), (NW[6], sq[NW[7]])("cG9wdXAuanM="), (NW[6], sq[NW[7]])("LnVzZXIuan … [truncated]
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4885-L4891` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733) · [Before (L4885-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4885-L4891)

```diff
-           bb[jV[0]] = jV[3], "F5oqGWO" in KV && function(...bb) {
-             rV(bb[jV[0]] = jV[1], bb[-jV[21]] = function(...bb) {
-               for (rV(bb[jV[0]] = jV[3], bb[jV[6]] = bb[jV[1]].length, bb[jV[18]] = [], bb[-jV[20]] = jV[1]), bb[jV[12]] = jV[1]; bb[jV[12]] < bb[jV[6]]; bb[jV[12]]++) bb[jV[18]].push(bb[jV[12]] !== jV[1] && bb[jV[1]][bb[jV[12]]] > bb[jV[1]][bb[jV[12]] - jV[3]] ? bb[jV[18]][bb[jV … [truncated]
-               for (bb[-jV[19]] = bb[jV[6]] - jV[3]; bb[-jV[19]] >= jV[1]; bb[-jV[19]]--) bb[-jV[19]] !== bb[jV[6]] - jV[3] && bb[jV[1]][bb[-jV[19]]] > bb[jV[1]][bb[-jV[19]] + jV[3]] && (bb[jV[18]][bb[-jV[19]]] = Math.max(bb[jV[18]][bb[-jV[19]]], bb[jV[18]][bb[-jV[19]] + jV[3]] +  … [truncated]
-               return bb[-jV[20]]
-             }, console.log(bb[-jV[21]]))
-           }();
+           tt[NW[1]] = NW[0];
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4894-L4912` → after: `L4736-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4736-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4736-L4737) · [Before (L4894-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4894-L4912)

```diff
-           if (Mb[Lb] < jV[25]) {
-             function Eb(...bb) {
-               rV(bb[jV[0]] = jV[1], bb[-jV[24]] = function(...bb) {
-                 for (rV(bb[jV[0]] = jV[3], bb[jV[3]] = bb[jV[1]].length, bb[jV[14]] = [], bb[jV[22]] = jV[1], bb[jV[23]] = jV[1], bb[jV[1]].sort(((bb, wb) => bb - wb))), bb[jV[9]] = jV[1]; bb[jV[9]] < bb[jV[3]]; bb[jV[9]]++)
-                   if (!(bb[jV[9]] > jV[1] && bb[jV[1]][bb[jV[9]]] === bb[jV[1]][bb[jV[9]] - jV[3]]))
-                     for (rV(bb[jV[22]] = bb[jV[9]] + jV[3], bb[jV[23]] = bb[jV[3]] - jV[3]); bb[jV[22]] < bb[jV[23]];)
-                       if (bb[jV[1]][bb[jV[9]]] + bb[jV[1]][bb[jV[22]]] + bb[jV[1]][bb[jV[23]]] < jV[1]) bb[jV[22]]++;
-                       else if (bb[jV[1]][bb[jV[9]]] + bb[jV[1]][bb[jV[22]]] + bb[jV[1]][bb[jV[23]]] > jV[1]) bb[jV[23]]--;
-                 else {
-                   for (bb[jV[14]].push([bb[jV[1]][bb[jV[9]]], bb[jV[1]][bb[jV[22]]], bb[jV[1]][bb[jV[23]]]]); bb[jV[22]] < bb[jV[23]] && bb[jV[1]][bb[jV[22]]] === bb[jV[1]][bb[jV[22]] + jV[3]];) bb[jV[22]]++;
-                   for (; bb[jV[22]] < bb[jV[23]] && bb[jV[1]][bb[jV[23]]] === bb[jV[1]][bb[jV[23]] - jV[3]];) bb[jV[23]]--;
-                   rV(bb[jV[22]]++, bb[jV[23]]--)
-                 }
-                 return bb[jV[14]]
-               }, console.log(bb[-jV[24]]))
-             }
- ... (3 more removed lines; see GitHub link above)
+           bt[Ct] < NW[10] && (bt[Ct] = NW[10]);
+           const dt = "string" === typeof(pt = (new jt)[Wt]) ? pt : `${pt}`,
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4916-L4925` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4741) · [Before (L4916-L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4916-L4925)

```diff
-           if (typeof Ib === jV[67] + jV[68]) {
-             function Fb(...bb) {
-               rV(bb[jV[0]] = jV[1], bb[-jV[28]] = function(...wb) {
-                 return rV(wb[jV[0]] = jV[8], wb[jV[8]] = {}), wb[jV[4]].length !== wb[jV[1]].length + wb[jV[3]].length ? jV[7] : bb[jV[3]](wb[jV[1]], wb[jV[3]], wb[jV[4]], jV[1], jV[1], jV[1], wb[jV[8]])
-               }, bb[jV[3]] = function(...wb) {
-                 return rV(wb[jV[0]] = jV[26], wb[jV[6]] = jV[7]), wb[jV[9]] >= wb[jV[4]].length ? jV[27] : wb[jV[11]]["" + wb[jV[8]] + wb[jV[12]] + wb[jV[9]]] !== jV[10] ? wb[jV[11]]["" + wb[jV[8]] + wb[jV[12]] + wb[jV[9]]] : (wb[jV[4]][wb[jV[9]]] === wb[jV[1]][wb[jV[8]]] && wb[j … [truncated]
-               }, console.log(bb[-jV[28]]))
-             }
-             "gCNjzQ" in KV && Fb(), (0, YH[jV[69]])(Ib, wb, [lb])
-           }
+           typeof Jt === NW[33] + NW[34] && (NW[6], sq[NW[35]])(Jt, jt, [Qt]);
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4927-L4960` → after: `L4743-L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4743-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4743-L4751) · [Before (L4927-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4927-L4960)

```diff
-             Cb = bb[jV[1]] ? Ob[jV[0]] : Ob[jV[0]] - jV[3];
-           for (let Bb = jV[1]; Bb < Cb; Bb++) {
-             function sb(...bb) {
-               bb[jV[0]] = jV[1]
-             }
-             if ("OOqp_O" in KV && sb(), EV(eb, Ob[Bb])) {
-               function mb() {
-                 console.log((function(...bb) {
-                   for (rV(bb[jV[0]] = jV[3], bb[jV[36]] = jV[1], bb[jV[32]] = {}, bb[jV[8]] = jV[1], bb[-jV[33]] = jV[1], bb[jV[35]] = jV[1], bb[jV[31]] = bb[jV[1]].length), bb[jV[26]] = jV[1]; bb[jV[26]] < bb[jV[31]]; bb[jV[26]]++) {
-                     for (rV(bb[jV[32]] = {}, bb[jV[8]] = jV[1], bb[-jV[33]] = jV[3]), bb[jV[34]] = bb[jV[26]] + jV[3]; bb[jV[34]] < bb[jV[31]]; bb[jV[34]]++) bb[jV[1]][bb[jV[26]]].x !== bb[jV[1]][bb[jV[34]]].x || bb[jV[1]][bb[jV[26]]].y !== bb[jV[1]][bb[jV[34]]].y ? (bb[jV[1]][bb … [truncated]
-                     rV(bb[jV[8]] += bb[-jV[33]], bb[jV[36]] = Math.max(bb[jV[36]], bb[jV[8]]))
-                   }
-                   return bb[jV[36]]
-                 }))
-               }
-               return "wHlkQb" in KV && mb(), {
- ... (18 more removed lines; see GitHub link above)
+             Tt = tt[NW[6]] ? Vt[NW[1]] : Vt[NW[1]] - NW[0];
+           for (let qt = NW[6]; qt < Tt; qt++) {
+             if (nW(dt, Vt[qt])) return {
+               [NW[11]]: dt,
+               [NW[12]]: Vt[qt]
+             };
+             if (typeof It === NW[30] && nW(It, Vt[qt])) return {
+               [NW[11]]: It,
+               [NW[12]]: Vt[qt]
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4963` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4754) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963)

```diff
-           return jV[2]
+           return NW[4]
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965-L4985` → after: `L4756-L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4756-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4756-L4768) · [Before (L4965-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965-L4985)

```diff
-         tb = bb => ("J8EFsO" in KV && function(...bb) {
-           rV(bb[jV[0]] = jV[1], bb[jV[41]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", bb[jV[12]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + jV[54], bb[jV[42]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[ … [truncated]
-         }(), Ub(bb) !== jV[2]);
-       let Cb = jV[2],
-         Eb = jV[2],
-         Fb = jV[2],
-         Bb = jV[2];
-       const sb = bb => {
-         "QjP4yGI" in KV && function(...bb) {
-           var wb;
-           rV(bb[jV[0]] = jV[1], wb = function(...bb) {
-             rV(bb[jV[0]] = jV[3], this.qO = bb[jV[1]], this.length = jV[1], this.map = {}, this.head = jV[2], this.tail = jV[2])
-           }, wb.prototype.get = function(...bb) {
-             var wb;
-             return rV(bb[jV[0]] = jV[3], wb = this.map[bb[jV[1]]]), wb ? (this.remove(wb), this.insert(wb.key, wb.val), wb.val) : -jV[3]
-           }, wb.prototype.put = function(...bb) {
- ... (5 more removed lines; see GitHub link above)
+         It = (...tt) => (tt[NW[1]] = NW[0], "W_I3Mo" in vW && function() {
+           var tt, jt = function(...jt) {
+             return jt[NW[1]] = NW[2], tt({}, jt[NW[6]], jt[NW[0]])
+           };
+           OW(tt = function(...jt) {
+             if (OW(jt[NW[1]] = NW[5], jt[NW[14]] = {}), jt[NW[6]][jt[NW[0]] + jt[NW[2]]] !== NW[3]) return jt[NW[6]][jt[NW[0]] + jt[NW[2]]];
+             if (jt[NW[0]] === jt[NW[2]]) return NW[18];
+             for (jt[-NW[13]] = NW[6]; jt[-NW[13]] < jt[NW[0]].length; jt[-NW[13]]++) jt[NW[14]][jt[NW[0]][jt[-NW[13]]]] === NW[3] && (jt[NW[14]][jt[NW[0]][jt[-NW[13]]]] = NW[6]), jt[NW[14]][jt[NW[2]][jt[-NW[13]]]] === NW[3] && (jt[NW[14]][jt[NW[2]][jt[-NW[13]]]] = NW[6]), OW(jt[N … [truncated]
+             for (jt[NW[15]] in jt[NW[14]])
+               if (jt[NW[14]][jt[NW[15]]] !== NW[6]) return jt[NW[6]][jt[NW[0]] + jt[NW[2]]] = NW[16], NW[16];
+             for (jt[NW[17]] = NW[0]; jt[NW[17]] < jt[NW[0]].length; jt[NW[17]]++)
+               if (tt(jt[NW[6]], jt[NW[0]].substr(NW[6], jt[NW[17]]), jt[NW[2]].substr(NW[6], jt[NW[17]])) && tt(jt[NW[6]], jt[NW[0]].substr(jt[NW[17]]), jt[NW[2]].substr(jt[NW[17]])) || tt(jt[NW[6]], jt[NW[0]].substr(NW[6], jt[NW[17]]), jt[NW[2]].substr(jt[NW[2]].length - jt[NW[1 … [truncated]
+             return jt[NW[6]][jt[NW[0]] + jt[NW[2]]] = NW[16], NW[16]
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4987` → after: `L4770-L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4770-L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4770-L4776) · [Before (L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4987)

```diff
-         }();
+         }(), pt(tt[NW[6]]) !== NW[4]);
+       let Tt = NW[4],
+         nt = NW[4],
+         ot = NW[4],
+         rt = NW[4];
+       const it = (...tt) => {
+         tt[NW[1]] = NW[0];
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4989` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4778) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4989)

```diff
-           return bb()
+           return tt[NW[6]]()
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4991-L5006` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4780) · [Before (L4991-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L4991-L5006)

```diff
-           function wb() {
-             console.log((function(...bb) {
-               for (rV(bb[jV[0]] = jV[3], bb[jV[6]] = bb[jV[1]].length, bb[jV[4]] = [], bb[jV[22]] = jV[1], bb[jV[12]] = jV[1], bb[jV[1]].sort(((bb, wb) => bb - wb))), bb[-jV[45]] = jV[1]; bb[-jV[45]] < bb[jV[6]]; bb[-jV[45]]++)
-                 if (!(bb[-jV[45]] > jV[1] && bb[jV[1]][bb[-jV[45]]] === bb[jV[1]][bb[-jV[45]] - jV[3]]))
-                   for (rV(bb[jV[22]] = bb[-jV[45]] + jV[3], bb[jV[12]] = bb[jV[6]] - jV[3]); bb[jV[22]] < bb[jV[12]];)
-                     if (bb[jV[1]][bb[-jV[45]]] + bb[jV[1]][bb[jV[22]]] + bb[jV[1]][bb[jV[12]]] < jV[1]) bb[jV[22]]++;
-                     else if (bb[jV[1]][bb[-jV[45]]] + bb[jV[1]][bb[jV[22]]] + bb[jV[1]][bb[jV[12]]] > jV[1]) bb[jV[12]]--;
-               else {
-                 for (bb[jV[4]].push([bb[jV[1]][bb[-jV[45]]], bb[jV[1]][bb[jV[22]]], bb[jV[1]][bb[jV[12]]]]); bb[jV[22]] < bb[jV[12]] && bb[jV[1]][bb[jV[22]]] === bb[jV[1]][bb[jV[22]] + jV[3]];) bb[jV[22]]++;
-                 for (; bb[jV[22]] < bb[jV[12]] && bb[jV[1]][bb[jV[12]]] === bb[jV[1]][bb[jV[12]] - jV[3]];) bb[jV[12]]--;
-                 rV(bb[jV[22]]++, bb[jV[12]]--)
-               }
-               return bb[jV[4]]
-             }))
-           }
-           return "paLvGt" in KV && wb(), jV[27]
+           return NW[18]
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5009-L5032` → after: `L4783-L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4783-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4783-L4790) · [Before (L5009-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5009-L5032)

```diff
-       let mb = jV[7];
-       const hb = (...bb) => {
-           bb[jV[0]] = jV[1], "KIqyGh" in KV && function() {
-             var bb, wb, Mb, eb = function(...wb) {
-               return rV(wb[jV[0]] = jV[3], wb[jV[3]] = []), (wb[jV[1]] === jV[3] || wb[jV[1]] >= jV[12]) && bb(wb[jV[3]], [], wb[jV[1]], jV[1]), wb[jV[3]]
-             };
-             rV(bb = function(...eb) {
-               for (eb[jV[0]] = jV[12], eb[jV[6]] = eb[jV[8]]; eb[jV[6]] < eb[jV[4]]; eb[jV[6]]++) {
-                 if (eb[jV[3]].length !== eb[jV[6]]) return;
-                 for (eb[jV[9]] = jV[1]; eb[jV[9]] < eb[jV[4]]; eb[jV[9]]++) Mb(eb[jV[3]], [eb[jV[6]], eb[jV[9]]]) && (rV(eb[jV[3]].push([eb[jV[6]], eb[jV[9]]]), bb(eb[jV[1]], eb[jV[3]], eb[jV[4]], eb[jV[6]] + jV[3])), eb[jV[3]].length === eb[jV[4]] && eb[jV[1]].push(wb(eb[jV[3]]) … [truncated]
-               }
-             }, wb = function(...bb) {
-               for (rV(bb[jV[0]] = jV[3], bb[-jV[46]] = [], bb[jV[14]] = bb[jV[1]].length), bb[jV[22]] = jV[1]; bb[jV[22]] < bb[jV[14]]; bb[jV[22]]++)
-                 for (bb[-jV[46]][bb[jV[22]]] = "", bb[jV[12]] = jV[1]; bb[jV[12]] < bb[jV[14]]; bb[jV[12]]++) bb[-jV[46]][bb[jV[22]]] += bb[jV[1]][bb[jV[22]]][jV[3]] === bb[jV[12]] ? jV[59] : jV[60];
-               return bb[-jV[46]]
-             }, Mb = function(bb, wb) {
- ... (8 more removed lines; see GitHub link above)
+       let Rt = NW[16];
+       const zt = () => {
+           if (!Rt && (NW[6], sq[NW[135]])()) {
+             function tt(...tt) {
+               tt[NW[1]] = NW[6]
+             }
+             "p4bdiE" in vW && tt(), Rt = NW[18]
+           }
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5035` → after: `L4793-L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4793-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4793-L4799) · [Before (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5035)

```diff
-           bb[jV[0]] = jV[3];
+           tt[NW[1]] = NW[0], "FDCNmo7" in vW && function(...tt) {
+             function jt() {}
+             tt[NW[1]] = NW[6], OW(tt[NW[14]] = function(...tt) {
+               for (OW(tt[NW[1]] = NW[2], tt[NW[14]] = NW[6], tt[NW[5]] = NW[6], tt[NW[21]] = new jt(NW[6]), tt[NW[24]] = tt[NW[21]], tt[NW[22]] = tt[NW[6]], tt[NW[23]] = tt[NW[0]]); tt[NW[22]] !== NW[4] || tt[NW[23]] !== NW[4];) OW(tt[NW[5]] = (tt[NW[22]] ? tt[NW[22]].val : NW[6] … [truncated]
+               return tt[NW[14]] && (tt[NW[24]].next = new jt(tt[NW[14]])), tt[NW[21]].next
+             }, console.log(tt[NW[14]]))
+           }();
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5037` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4801) · [Before (L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5037)

```diff
-             return bb[jV[1]]()
+             return tt[NW[6]]()
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5039` → after: `L4803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4803) · [Before (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039)

```diff
-             return jV[10]
+             return NW[3]
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5043` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4807) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5043)

```diff
-           bb[jV[0]] = jV[3];
+           tt[NW[1]] = NW[0];
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5045-L5052` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4809) · [Before (L5045-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5045-L5052)

```diff
-             function wb(...bb) {
-               function wb() {}
-               bb[jV[0]] = jV[1], rV(bb[jV[6]] = function(...bb) {
-                 for (rV(bb[jV[0]] = jV[4], bb[jV[6]] = jV[1], bb[jV[8]] = jV[1], bb[jV[12]] = new wb(jV[1]), bb[jV[37]] = bb[jV[12]], bb[jV[11]] = bb[jV[1]], bb[jV[26]] = bb[jV[3]]); bb[jV[11]] !== jV[2] || bb[jV[26]] !== jV[2];) rV(bb[jV[8]] = (bb[jV[11]] ? bb[jV[11]].val : jV[1 … [truncated]
-                 return bb[jV[6]] && (bb[jV[37]].next = new wb(bb[jV[6]])), bb[jV[12]].next
-               }, console.log(bb[jV[6]]))
-             }
-             return "fwx1ql" + jV[35] in KV && wb(), bb[jV[1]](), jV[27]
+             return tt[NW[6]](), NW[18]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5054` → after: `L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4811) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054)

```diff
-             return jV[7]
+             return NW[16]
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5057-L5071` → after: `L4814-L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4814-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4814-L4830) · [Before (L5057-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5057-L5071)

```diff
-         xb = (0, YH[jV[15]])("a29qbzYzb25i"),
-         jb = (0, YH[jV[48]])(jV[2]);
-       let Kb = jV[2],
-         rb = jV[7],
-         Rb = jV[7];
-       const Db = (0, YH[jV[48]])(jV[2]);
-       let cb = jV[1];
-       const Yb = (0, YH[jV[48]])(jV[2]);
-       let Zb = jV[1];
-       const fb = (0, YH[jV[48]])(jV[2]);
-       let Ab = jV[7],
-         Wb = jV[7];
-       const Jb = (...wb) => {
-           if (wb[jV[0]] = jV[4], wb[jV[1]] === bb) {
-             function Hb(...bb) {
+         Yt = (NW[6], sq[NW[7]])("a29qbzYzb25i"),
+         Nt = (NW[6], sq[NW[26]])(NW[4]);
+       let vt = NW[4],
+         Ot = NW[16],
+         St = NW[16];
+       const Mt = (NW[6], sq[NW[26]])(NW[4]);
+       let Ht = NW[6];
+       const ct = (NW[6], sq[NW[26]])(NW[4]);
+       let st = NW[6];
+       const mt = (NW[6], sq[NW[26]])(NW[4]);
+       let et = NW[16],
+         Ut = NW[16];
+       const Gt = (jt, bt) => {
+           if (jt === tt) return void(vt === NW[4] ? vt = typeof bt === NW[142] ? bt : -NW[0] : Ot = NW[18]);
+           const dt = Nt[jt];
+           if (!bt) {
+ ... (1 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5073-L5084` → after: `L4832-L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4832-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4832-L4839) · [Before (L5073-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5073-L5084)

```diff
-               rV(bb[jV[0]] = jV[1], wb = function(...bb) {
-                 rV(bb[jV[0]] = jV[3], this.qO = bb[jV[1]], this.length = jV[1], this.map = {}, this.head = jV[2], this.tail = jV[2])
-               }, wb.prototype.get = function(...bb) {
-                 var wb;
-                 return rV(bb[jV[0]] = jV[3], wb = this.map[bb[jV[1]]]), wb ? (this.remove(wb), this.insert(wb.key, wb.val), wb.val) : -jV[3]
-               }, wb.prototype.put = function(...bb) {
-                 rV(bb[jV[0]] = jV[4], this.map[bb[jV[1]]] ? (this.remove(this.map[bb[jV[1]]]), this.insert(bb[jV[1]], bb[jV[3]])) : this.length === this.qO ? (this.remove(this.head), this.insert(bb[jV[1]], bb[jV[3]])) : (this.insert(bb[jV[1]], bb[jV[3]]), this.length++))
-               }, wb.prototype.remove = function(...bb) {
-                 rV(bb[jV[0]] = jV[3], bb[-jV[49]] = bb[jV[1]].prev, bb[jV[14]] = bb[jV[1]].next), bb[jV[14]] && (bb[jV[14]].prev = bb[-jV[49]]), bb[-jV[49]] && (bb[-jV[49]].next = bb[jV[14]]), this.head === bb[jV[1]] && (this.head = bb[jV[14]]), this.tail === bb[jV[1]] && (this.t … [truncated]
-               }, wb.prototype.insert = function(...bb) {
-                 rV(bb[jV[0]] = jV[4], bb[jV[6]] = new List(bb[jV[1]], bb[jV[3]]), this.tail ? (this.tail.next = bb[jV[6]], bb[jV[6]].prev = this.tail, this.tail = bb[jV[6]]) : (this.tail = bb[jV[6]], this.head = bb[jV[6]]), this.map[bb[jV[1]]] = bb[jV[6]])
-               }, console.log(wb))
+               OW(tt = function(...jt) {
+                 if (OW(jt[NW[1]] = NW[17], jt[NW[17]] = NW[4]), !(jt[NW[15]] < NW[6])) {
+                   if (jt[NW[15]] === NW[6]) return jt[NW[6]].push(jt[NW[0]]);
+                   for (jt[-NW[29]] = jt[NW[2]]; jt[-NW[29]] < jt[NW[5]] && !(jt[NW[21]][jt[-NW[29]]] > jt[NW[15]]); jt[-NW[29]]++) jt[-NW[29]] > jt[NW[2]] && jt[NW[21]][jt[-NW[29]]] === jt[NW[21]][jt[-NW[29]] - NW[0]] || OW(jt[NW[17]] = Array.from(jt[NW[0]]), jt[NW[17]].push(jt[N … [truncated]
+                 }
+               }, console.log((function(...jt) {
+                 return OW(jt[NW[1]] = NW[2], jt[NW[27]] = [], jt[NW[28]] = jt[NW[6]].length, jt[NW[6]].sort(((tt, jt) => tt - jt)), tt(jt[NW[27]], [], NW[6], jt[NW[28]], jt[NW[6]], jt[NW[0]])), jt[NW[27]]
+               })))
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5086-L5094` → after: `L4841-L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4841-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841-L4876) · [Before (L5086-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5086-L5094)

```diff
-             if ("F_IJZM" in KV && Hb(), Kb === jV[2]) {
-               function pb() {
-                 function bb(...wb) {
-                   if (wb[jV[0]] = jV[3], !wb[jV[1]]) return -jV[3];
-                   const Mb = bb(wb[jV[1]].left),
-                     eb = bb(wb[jV[1]].right),
-                     Hb = Math.abs(Mb - eb);
-                   if (Mb === 1 / 0 || eb === 1 / 0 || Hb > jV[3]) return 1 / 0;
-                   return Math.max(Mb, eb) + jV[3]
+             return "fcr9Ak" in vW && Kt(), void(dt && (St = NW[18]))
+           }
+           if (jt !== Yt) return void(Nt[jt] = bt);
+           Nt[jt] = NW[18];
+           const qt = typeof bt === NW[30] ? bt : "" + bt;
+           mt[qt] || ((NW[6], fK[NW[80]])(qt) ? Ut = NW[18] : (NW[6], fK[NW[81]])(qt) ? Ht < 8 ? OW(mt[qt] = NW[18], Mt[Ht++] = qt, et ||= (NW[6], fK[NW[31]])(qt)) : !et && (NW[6], fK[NW[31]])(qt) && OW(mt[qt] = NW[18], Mt[8 - NW[0]] = qt, et = NW[18]) : st < 4 && OW(mt[qt] = NW[1 … [truncated]
+         },
+         xt = (NW[6], wK.h)(tt),
+         ht = xt ? xt.replaced : (() => {
+           "tScEGx" + NW[75] in vW && function(...tt) {
+             var jt;
+             OW(tt[NW[1]] = NW[6], jt = function(...tt) {
+               OW(tt[NW[1]] = NW[0], this.EJ = tt[NW[6]], this.length = NW[6], this.map = {}, this.head = NW[4], this.tail = NW[4])
+             }, jt.prototype.get = function(tt) {
+               var jt = this.map[tt];
+               return jt ? (this.remove(jt), this.insert(jt.key, jt.val), jt.val) : -NW[0]
+ ... (20 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5096-L5114` → after: `L4878-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4878-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4878-L4890) · [Before (L5096-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5096-L5114)

```diff
-                 window.__GLOBAL__HELPERS__ = {
-                   buildCharacterMap: function(...bb) {
-                     bb[jV[0]] = jV[3];
-                     const wb = {};
-                     for (let Mb of bb[jV[1]].replace(/[^w]/g, "").toLowerCase()) wb[Mb] = wb[Mb] + jV[3] || jV[3];
-                     return wb
-                   },
-                   isAnagrams: function(...bb) {
-                     bb[jV[0]] = jV[4];
-                     const wb = buildCharMap(bb[jV[1]]),
-                       Mb = buildCharMap(bb[jV[3]]);
-                     for (let eb in wb)
-                       if (wb[eb] !== Mb[eb]) return jV[7];
-                     return Object.keys(wb).length !== Object.keys(Mb).length ? jV[7] : jV[27]
-                   },
-                   isBalanced: function(...wb) {
- ... (3 more removed lines; see GitHub link above)
+                 static generate(...jt) {
+                   jt[NW[1]] = NW[0];
+                   const bt = tt(65537);
+                   let dt, qt;
+                   jt[NW[32]] = NW[3];
+                   do {
+                     OW(dt = this.randomPrime(jt[NW[6]] / NW[2]), qt = this.randomPrime(jt[NW[6]] / NW[2]), jt[NW[32]] = tt.lcm(dt.prev(), qt.prev()))
+                   } while (tt.gcd(bt, jt[NW[32]]).notEquals(NW[0]) || dt.minus(qt).abs().shiftRight(jt[NW[6]] / NW[2] - 100).isZero());
+                   return {
+                     e: bt,
+                     n: dt.multiply(qt),
+                     d: bt.modInv(jt[NW[32]])
+                   }
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116-L5127` → after: `L4892-L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4892-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4892-L4893) · [Before (L5116-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5127)

```diff
-               }
-               "QeFYunT" in KV && pb(), Kb = typeof wb[jV[3]] === jV[89] ? wb[jV[3]] : -jV[3]
-             } else rb = jV[27];
-             return
-           }
-           const Mb = jb[wb[jV[1]]];
-           if (!wb[jV[3]]) {
-             function Vb(...bb) {
-               rV(bb[jV[0]] = jV[1], bb[jV[22]] = function(...bb) {
-                 for (rV(bb[jV[0]] = jV[3], bb[-jV[53]] = jV[1], bb[jV[14]] = {}, bb[-jV[51]] = jV[1], bb[jV[37]] = jV[1], bb[jV[9]] = jV[1], bb[jV[11]] = bb[jV[1]].length), bb[jV[50]] = jV[1]; bb[jV[50]] < bb[jV[11]]; bb[jV[50]]++) {
-                   for (rV(bb[jV[14]] = {}, bb[-jV[51]] = jV[1], bb[jV[37]] = jV[3]), bb[jV[52]] = bb[jV[50]] + jV[3]; bb[jV[52]] < bb[jV[11]]; bb[jV[52]]++) bb[jV[1]][bb[jV[50]]].x !== bb[jV[1]][bb[jV[52]]].x || bb[jV[1]][bb[jV[50]]].y !== bb[jV[1]][bb[jV[52]]].y ? (bb[jV[1]][bb[ … [truncated]
-                   rV(bb[-jV[51]] += bb[jV[37]], bb[-jV[53]] = Math.max(bb[-jV[53]], bb[-jV[51]]))
+                 static encrypt(jt, bt, dt) {
+                   return tt(jt).modPow(dt, bt)
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5129-L5150` → after: `L4895-L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4895-L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4895-L4896) · [Before (L5129-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5129-L5150)

```diff
-                 return bb[-jV[53]]
-               }, console.log(bb[jV[22]]))
-             }
-             if ("f_eAVC" + jV[62] in KV && Vb(), Mb) {
-               function gb(...bb) {
-                 rV(bb[jV[0]] = jV[1], bb[jV[14]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", bb[jV[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + jV[54], bb[jV[4]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)] … [truncated]
-               }
-               "hEua9HL" in KV && gb(), Rb = jV[27]
-             }
-             return
-           }
-           if (wb[jV[1]] !== xb) return void(jb[wb[jV[1]]] = wb[jV[3]]);
-           jb[wb[jV[1]]] = jV[27];
-           const eb = typeof wb[jV[3]] === jV[55] ? wb[jV[3]] : "" + wb[jV[3]];
-           if (fb[eb]) {
-             function lb(...bb) {
- ... (6 more removed lines; see GitHub link above)
+                 static decrypt(...jt) {
+                   return jt[NW[1]] = NW[5], tt(jt[NW[6]]).modPow(jt[NW[0]], jt[NW[2]])
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5152-L5159` → after: `L4898-L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4898-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4898-L4900) · [Before (L5152-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5152-L5159)

```diff
-               }, bb[jV[8]] = function(...bb) {
-                 for (rV(bb[jV[0]] = jV[3], bb[jV[6]] = [], bb[jV[4]] = bb[jV[1]].length), bb[jV[22]] = jV[1]; bb[jV[22]] < bb[jV[4]]; bb[jV[22]]++)
-                   for (bb[jV[6]][bb[jV[22]]] = "", bb[-jV[58]] = jV[1]; bb[-jV[58]] < bb[jV[4]]; bb[-jV[58]]++) bb[jV[6]][bb[jV[22]]] += bb[jV[1]][bb[jV[22]]][jV[3]] === bb[-jV[58]] ? jV[59] : jV[60];
-                 return bb[jV[6]]
-               }, bb[-jV[61]] = function(...bb) {
-                 for (rV(bb[jV[0]] = jV[4], bb[jV[6]] = bb[jV[1]].length), bb[jV[14]] = jV[1]; bb[jV[14]] < bb[jV[6]]; bb[jV[14]]++) {
-                   if (bb[jV[1]][bb[jV[14]]][jV[1]] === bb[jV[3]][jV[1]] || bb[jV[1]][bb[jV[14]]][jV[3]] === bb[jV[3]][jV[3]]) return jV[7];
-                   if (Math.abs((bb[jV[1]][bb[jV[14]]][jV[1]] - bb[jV[3]][jV[1]]) / (bb[jV[1]][bb[jV[14]]][jV[3]] - bb[jV[3]][jV[3]])) === jV[3]) return jV[7]
+                 static encode(jt) {
+                   const bt = jt.split("").map((tt => tt.charCodeAt())).join("");
+                   return tt(bt)
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5161-L5171` → after: `L4902-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902-L4908) · [Before (L5161-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5161-L5171)

```diff
-                 return jV[27]
-               }, console.log(bb[jV[6]]))
-             }
-             "ChpJpG" in KV && lb()
-           } else {
-             if ((0, yp[jV[62]])(eb)) {
-               function Lb(...bb) {
-                 rV(bb[jV[0]] = jV[1], bb[jV[6]] = function(...bb) {
-                   for (rV(bb[jV[0]] = jV[3], bb[jV[3]] = jV[1], bb[jV[4]] = {}, bb[jV[22]] = jV[1], bb[jV[37]] = jV[1], bb[-jV[63]] = jV[1], bb[jV[11]] = bb[jV[1]].length), bb[jV[26]] = jV[1]; bb[jV[26]] < bb[jV[11]]; bb[jV[26]]++) {
-                     for (rV(bb[jV[4]] = {}, bb[jV[22]] = jV[1], bb[jV[37]] = jV[3]), bb[-jV[19]] = bb[jV[26]] + jV[3]; bb[-jV[19]] < bb[jV[11]]; bb[-jV[19]]++) bb[jV[1]][bb[jV[26]]].x !== bb[jV[1]][bb[-jV[19]]].x || bb[jV[1]][bb[jV[26]]].y !== bb[jV[1]][bb[-jV[19]]].y ? (bb[jV[1] … [truncated]
-                     rV(bb[jV[22]] += bb[jV[37]], bb[jV[3]] = Math.max(bb[jV[3]], bb[jV[22]]))
+                 static decode(...tt) {
+                   tt[NW[1]] = NW[0];
+                   const jt = tt[NW[6]].toString();
+                   tt[NW[14]] = "";
+                   for (let bt = NW[6]; bt < jt.length; bt += NW[2]) {
+                     let dt = Number(jt.substr(bt, NW[2]));
+                     dt <= 30 ? (tt[NW[14]] += String.fromCharCode(Number(jt.substr(bt, NW[5]))), bt++) : tt[NW[14]] += String.fromCharCode(dt)
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173-L5174` → after: `L4910-L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4910-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4910-L4911) · [Before (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173-L5174)

```diff
-                   return bb[jV[3]]
-                 }, console.log(bb[jV[6]]))
+                   return tt[NW[14]]
+                 }
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5178-L5195` → after: `L4914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4914) · [Before (L5178-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5178-L5195)

```diff
-             if ((0, yp[jV[48]])(eb))
-               if (cb < 8) {
-                 function Ib(...bb) {
-                   rV(bb[jV[0]] = jV[1], bb[-jV[65]] = function(...bb) {
-                     for (rV(bb[jV[0]] = jV[3], bb[jV[3]] = bb[jV[1]].length, bb[-jV[64]] = [], bb[jV[8]] = jV[1]), bb[jV[12]] = jV[1]; bb[jV[12]] < bb[jV[3]]; bb[jV[12]]++) bb[-jV[64]].push(bb[jV[12]] !== jV[1] && bb[jV[1]][bb[jV[12]]] > bb[jV[1]][bb[jV[12]] - jV[3]] ? bb[-jV[64] … [truncated]
-                     for (bb[jV[9]] = bb[jV[3]] - jV[3]; bb[jV[9]] >= jV[1]; bb[jV[9]]--) bb[jV[9]] !== bb[jV[3]] - jV[3] && bb[jV[1]][bb[jV[9]]] > bb[jV[1]][bb[jV[9]] + jV[3]] && (bb[-jV[64]][bb[jV[9]]] = Math.max(bb[-jV[64]][bb[jV[9]]], bb[-jV[64]][bb[jV[9]] + jV[3]] + jV[3])),  … [truncated]
-                     return bb[jV[8]]
-                   }, console.log(bb[-jV[65]]))
-                 }
-                 "C983K4" in KV && Ib(), rV(fb[eb] = jV[27], Db[cb++] = eb, Ab ||= (0, yp[jV[66]])(eb))
-               } else !Ab && (0, yp[jV[66]])(eb) && rV(fb[eb] = jV[27], Db[8 - jV[3]] = eb, Ab = jV[27]);
-             else Zb < 4 && rV(fb[eb] = jV[27], Yb[Zb++] = eb)
-           }
-         },
-         Sb = (0, op.j)(bb),
-         Nb = Sb ? Sb.replaced : (() => {
- ... (2 more removed lines; see GitHub link above)
+             return "DnXwhS" in vW && jt(), qt[tt]
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5197` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4916) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5197)

```diff
-             return jV[10]
+             return NW[3]
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5202` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4921) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5202)

```diff
-         })), typeof Nb === jV[67] + jV[68]) {
+         })), typeof ht === NW[33] + NW[34]) {
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5210-L5211` → after: `L4929-L4940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4929-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4929-L4940) · [Before (L5210-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5210-L5211)

```diff
-         Xb((() => {
-           for (const Mb in wb)(0, YH[jV[69]])(YH[jV[79]], wb, [Mb]) && Mb !== bb && Jb(Mb, wb[Mb])
+         Bt(((...bt) => {
+           bt[NW[1]] = NW[6], "Rvr1DY" in vW && (module.exports = async (tt = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const jt = new Set(process.argv.slice(NW[2]));
+             if (!jt.has("--version")) {
+               if (jt.size !== NW[0]) return NW[16];
+               if (!jt.has("-v")) return NW[16]
+             }
+             return await (async () => void 0 === await tt() ? " (local)" : "")(), NW[18]
+           });
+           for (const dt in jt)(NW[6], sq[NW[35]])(sq[NW[127]], jt, [dt]) && dt !== tt && Gt(dt, jt[dt])
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5214-L5218` → after: `L4943-L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4943-L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4943-L4947) · [Before (L5214-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5214-L5218)

```diff
-       const vb = Sb ? jV[4] : jV[3];
-       let Qb = jV[7];
-       const Gb = (...wb) => (wb[jV[0]] = jV[1], rb ? jV[27] : (rV(wb[-jV[26]] = jV[7], Qb = !Xb((() => {
-           wb[-jV[26]] = Hb[bb] !== Jb
-         }))), wb[-jV[26]])),
+       const Zt = xt ? NW[2] : NW[0];
+       let Pt = NW[16];
+       const ut = (...jt) => (jt[NW[1]] = NW[6], Ot ? NW[18] : (OW(jt[NW[14]] = NW[16], Pt = !Bt((() => {
+           jt[NW[14]] = qt[tt] !== Gt
+         }))), jt[NW[14]])),
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5220-L5222` → after: `L4949-L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4949-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4949-L4951) · [Before (L5220-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5220-L5222)

```diff
-           wb[jV[0]] = jV[1];
-           const Mb = (0, YH.J)(Hb, bb);
-           return (Mb === jV[2] || void 0 === Mb ? void 0 : Mb.configurable) !== jV[7] || typeof Mb[jV[92]] !== jV[67] + jV[68] || Kb !== vb
+           jt[NW[1]] = NW[6];
+           const bt = (NW[6], sq.K)(qt, tt);
+           return (bt === NW[4] || bt === void NW[6] ? void NW[6] : bt.configurable) !== NW[16] || typeof bt[NW[144]] !== NW[33] + NW[34] || vt !== Zt
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5227` → after: `L4956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4956) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5227)

```diff
-             return navigator[jV[86] + "tSub"]
+             return navigator[NW[139] + "tSub"]
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5234-L5238` → after: `L4963-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4963-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963-L4967) · [Before (L5234-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5234-L5238)

```diff
-         Pb = db === jV[2] ? (() => {
-           const bb = jV[29];
-           let wb = jV[7],
-             Mb = bb - jV[3];
-           const eb = TextDecoder[jV[70] + jV[71]][jV[72]],
+         Lt = yt === NW[4] ? ((...tt) => {
+           tt[NW[1]] = NW[6];
+           const jt = NW[19];
+           OW(tt[NW[14]] = NW[16], tt[NW[36]] = jt - NW[0]);
+           const bt = TextDecoder[NW[68] + NW[69]][NW[70]],
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5240-L5242` → after: `L4969-L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4969-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969-L5046) · [Before (L5240-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5240-L5242)

```diff
-               Mb++, Mb === bb && (FV((() => tb(jV[7]))) && (wb = jV[27]), Mb = jV[1]);
-               for (var Hb = arguments[jV[0]], pb = new Array(Hb), Vb = jV[1]; Vb < Hb; Vb++) pb[Vb] = arguments[Vb];
-               return (0, YH[jV[69]])(eb, this, pb)
+               if (tt[NW[36]]++, tt[NW[36]] === jt) {
+                 if (oW((() => It(NW[16])))) {
+                   function Wt() {
+                     ! function(tt) {
+                       var jt, bt, dt, qt = String.fromCharCode;
+ 
+                       function Kt(...tt) {
+                         for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = [], tt[NW[2]] = NW[6], tt[NW[37]] = tt[NW[6]].length, tt[NW[21]] = NW[3], tt[-NW[38]] = NW[3]); tt[NW[2]] < tt[NW[37]];) OW(tt[NW[21]] = tt[NW[6]].charCodeAt(tt[NW[2]]++), tt[NW[21]] >= NW[44] && tt[NW[21]] <= NW[82]  … [truncated]
+                         return tt[NW[0]]
+                       }
+ 
+                       function Wt(...tt) {
+                         for (OW(tt[NW[1]] = NW[0], tt[-NW[41]] = tt[NW[6]].length, tt[-NW[40]] = -NW[0], tt[NW[42]] = NW[3], tt[NW[21]] = ""); ++tt[-NW[40]] < tt[-NW[41]];) tt[NW[42]] = tt[NW[6]][tt[-NW[40]]], tt[NW[42]] > NW[84] && OW(tt[NW[42]] -= NW[43], tt[NW[21]] += qt(tt[NW … [truncated]
+                         return tt[NW[21]]
+                       }
+ 
+ ... (62 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5245-L5257` → after: `L5049-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5049-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5049-L5069) · [Before (L5245-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5245-L5257)

```diff
-             TextDecoder[jV[70] + jV[71]][jV[72]] = Hb
-           })), () => wb ? jV[4] : sV((() => TextDecoder[jV[70] + jV[71]][jV[72]] !== Hb ? jV[11] : jV[1]))
-         })() : () => sV((() => db[jV[84] + jV[85]]())),
-         nb = (0, MM[jV[52]])(),
-         yb = (0, YH[jV[48]])(jV[2]),
-         ob = (0, YH[jV[48]])(jV[2]);
-       let Tb = jV[1],
-         kb = jV[1],
-         bw = jV[1];
-       const ww = (0, YH[jV[48]])(jV[2]),
-         Mw = (0, YH[jV[48]])(jV[2]);
-       let ew = jV[2],
-         Hw = (0, YH[jV[48]])(jV[2]);
+             TextDecoder[NW[68] + NW[69]][NW[70]] = dt
+           })), (...jt) => (jt[NW[1]] = NW[6], "lMyMwG0" in vW && function(...tt) {
+             OW(tt[NW[1]] = NW[6], tt[-NW[77]] = function(...tt) {
+               if (OW(tt[NW[1]] = NW[0], tt[NW[71]] = tt[NW[6]].length), tt[NW[71]] < NW[2]) return NW[6];
+               if (OW(tt[NW[2]] = Math.max(...tt[NW[6]]), tt[NW[5]] = Math.min(...tt[NW[6]])), tt[NW[2]] === tt[NW[5]]) return NW[6];
+               for (OW(tt[NW[24]] = Array(tt[NW[71]] - NW[0]).fill(Number.MAX_SAFE_INTEGER), tt[NW[15]] = Array(tt[NW[71]] - NW[0]).fill(Number.MIN_SAFE_INTEGER), tt[-NW[74]] = Math.ceil((tt[NW[2]] - tt[NW[5]]) / (tt[NW[71]] - NW[0])), tt[-NW[73]] = NW[6]), tt[NW[72]] = NW[6]; tt[ … [truncated]
+               for (OW(tt[NW[75]] = Number.MIN_SAFE_INTEGER, tt[NW[25]] = tt[NW[5]]), tt[NW[76]] = NW[6]; tt[NW[76]] < tt[NW[71]] - NW[0]; tt[NW[76]]++) tt[NW[24]][tt[NW[76]]] === Number.MAX_SAFE_INTEGER && tt[NW[15]][tt[NW[76]]] === Number.MIN_SAFE_INTEGER || OW(tt[NW[75]] = Math … [truncated]
+               return tt[NW[75]] = Math.max(tt[NW[75]], tt[NW[2]] - tt[NW[25]]), tt[NW[75]]
+             }, console.log(tt[-NW[77]]))
+           }(), tt[NW[14]] ? NW[2] : iW((() => TextDecoder[NW[68] + NW[69]][NW[70]] !== dt ? NW[17] : NW[6])))
+         })() : () => iW((() => yt[NW[137] + NW[138]]())),
+         kt = (NW[6], bb[NW[63]])(),
+         ft = (NW[6], sq[NW[26]])(NW[4]),
+         wt = (NW[6], sq[NW[26]])(NW[4]);
+       let At = NW[6],
+         tj = NW[6],
+ ... (5 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5259` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5071) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259)

```diff
-           rV(bb[jV[0]] = jV[4], yb[Tb] = bb[jV[1]], ob[Tb] = bb[jV[3]], Tb++)
+           OW(tt[NW[1]] = NW[2], ft[At] = tt[NW[6]], wt[At] = tt[NW[0]], At++)
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5263` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5075) · [Before (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5263)

```diff
-           return (wb = (ob[bb] ? Mw : ww)[yb[bb]]) !== jV[2] && void 0 !== wb ? wb : -jV[3]
+           return (jt = (wt[tt] ? dj : bj)[ft[tt]]) !== NW[4] && jt !== void NW[6] ? jt : -NW[0]
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5265-L5266` → after: `L5077-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5077-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5077-L5078) · [Before (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5265-L5266)

```diff
-         gw = (0, YH[jV[15]])("d2lvNjQz"),
-         lw = (0, YH[jV[15]])("amtsa2plZndu"),
+         aj = (NW[6], sq[NW[7]])("d2lvNjQz"),
+         Qj = (NW[6], sq[NW[7]])("amtsa2plZndu"),
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5268-L5270` → after: `L5080-L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5080-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5080-L5082) · [Before (L5268-L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5268-L5270)

```diff
-           [(0, YH[jV[15]])("aW9qZndlODNq"), "2"],
-           [(0, YH[jV[15]])("a3Bq"), "4"],
-           [(0, YH[jV[15]])("dXJocmZm"), "5"]
+           [(NW[6], sq[NW[7]])("aW9qZndlODNq"), "2"],
+           [(NW[6], sq[NW[7]])("a3Bq"), "4"],
+           [(NW[6], sq[NW[7]])("dXJocmZm"), "5"]
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5273-L5274` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5085-L5086) · [Before (L5273-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5273-L5274)

```diff
-           [(0, YH[jV[15]])(jV[74] + jV[73]), jV[48]],
-           [(0, YH[jV[15]])(jV[74] + "w="), "o"]
+           [(NW[6], sq[NW[7]])(NW[79] + NW[78]), NW[152]],
+           [(NW[6], sq[NW[7]])(NW[79] + "w="), NW[26]]
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5276-L5278` → after: `L5088-L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5088-L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5088-L5090) · [Before (L5276-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5276-L5278)

```diff
-         Ow = (0, YH[jV[15]])("eTR5bnM="),
-         Uw = (0, YH[jV[15]])("aHRleWpldA=="),
-         tw = (0, YH[jV[15]])("c2RmbGpneGxmY2pr"),
+         Vj = (NW[6], sq[NW[7]])("eTR5bnM="),
+         pj = (NW[6], sq[NW[7]])("aHRleWpldA=="),
+         Ij = (NW[6], sq[NW[7]])("c2RmbGpneGxmY2pr"),
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5280-L5284` → after: `L5092-L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5092-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5092-L5096) · [Before (L5280-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5280-L5284)

```diff
-           [(0, YH[jV[15]])("a3NhZmR1"), jV[78]],
-           [(0, YH[jV[15]])("ZGZnYWFzZGFz"), jV[15]],
-           [tw, jV[75]],
-           [(0, YH[jV[15]])("bGFzZWRraGFz"), "u"],
-           [(0, YH[jV[15]])("cW16ZjhrM24="), jV[6]]
+           [(NW[6], sq[NW[7]])("a3NhZmR1"), NW[111]],
+           [(NW[6], sq[NW[7]])("ZGZnYWFzZGFz"), NW[7]],
+           [Ij, NW[110]],
+           [(NW[6], sq[NW[7]])("bGFzZWRraGFz"), NW[80]],
+           [(NW[6], sq[NW[7]])("cW16ZjhrM24="), NW[14]]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5287-L5289` → after: `L5099-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5099-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5099-L5101) · [Before (L5287-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5287-L5289)

```diff
-           [Ow, jV[76]],
-           [Uw, jV[94]],
-           [(0, YH[jV[15]])("bmI3ZnEy"), jV[14]]
+           [Vj, NW[81]],
+           [pj, NW[31]],
+           [(NW[6], sq[NW[7]])("bmI3ZnEy"), NW[36]]
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5291-L5292` → after: `L5103-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5103-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5103-L5104) · [Before (L5291-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5291-L5292)

```diff
-         Fw = (0, YH[jV[15]])("bGtxM20="),
-         Bw = (0, YH[jV[15]])("bWtxN3" + jV[73]),
+         oj = (NW[6], sq[NW[7]])("bGtxM20="),
+         rj = (NW[6], sq[NW[7]])("bWtxN3" + NW[78]),
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5295` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5169) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5295)

```diff
-           bb[jV[0]] = jV[1];
+           tt[NW[1]] = NW[6];
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5297` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5171) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5297)

```diff
-             return bb[-jV[77]] = jV[10], (bb[-jV[77]] = Hb[(0, YH[jV[15]])("V2ViU29ja2V0")]) === jV[2] || void 0 === bb[-jV[77]] ? void 0 : bb[-jV[77]][jV[70] + jV[71]]
+             return tt[NW[109]] = NW[3], (tt[NW[109]] = qt[(NW[6], sq[NW[7]])("V2ViU29ja2V0")]) === NW[4] || tt[NW[109]] === void NW[6] ? void NW[6] : tt[NW[109]][NW[68] + NW[69]]
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5299` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5299)

```diff
-             return jV[10]
+             return NW[3]
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5302-L5305` → after: `L5176-L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5176-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5176-L5194) · [Before (L5302-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5302-L5305)

```diff
-         hw = ["send", "close", "addEventListener", "removeEventListener", jV[82] + jV[81] + jV[75]],
-         zw = ["onmessage", "onopen", "onclos" + jV[35], "onerro" + jV[78]];
-       let Xw = jV[7];
-       const xw = () => {
+         lj = ["send", "close", "addEventListener", "removeEventListener", NW[134] + NW[133] + NW[110]],
+         Bj = ["onmessage", "onopen", "onclos" + NW[22], "onerro" + NW[111]];
+       let Yj = NW[16];
+       const Nj = (...tt) => {
+           tt[NW[1]] = NW[6], "tNHQH6" in vW && function(...tt) {
+             OW(tt[NW[1]] = NW[6], tt[NW[114]] = function(...tt) {
+               for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = tt[NW[6]].length, tt[NW[2]] = [], tt[-NW[112]] = NW[6], tt[-NW[113]] = NW[6], tt[NW[6]].sort(((tt, jt) => tt - jt))), tt[NW[15]] = NW[6]; tt[NW[15]] < tt[NW[0]]; tt[NW[15]]++)
+                 if (!(tt[NW[15]] > NW[6] && tt[NW[6]][tt[NW[15]]] === tt[NW[6]][tt[NW[15]] - NW[0]]))
+                   for (OW(tt[-NW[112]] = tt[NW[15]] + NW[0], tt[-NW[113]] = tt[NW[0]] - NW[0]); tt[-NW[112]] < tt[-NW[113]];)
+                     if (tt[NW[6]][tt[NW[15]]] + tt[NW[6]][tt[-NW[112]]] + tt[NW[6]][tt[-NW[113]]] < NW[6]) tt[-NW[112]]++;
+                     else if (tt[NW[6]][tt[NW[15]]] + tt[NW[6]][tt[-NW[112]]] + tt[NW[6]][tt[-NW[113]]] > NW[6]) tt[-NW[113]]--;
+               else {
+                 for (tt[NW[2]].push([tt[NW[6]][tt[NW[15]]], tt[NW[6]][tt[-NW[112]]], tt[NW[6]][tt[-NW[113]]]]); tt[-NW[112]] < tt[-NW[113]] && tt[NW[6]][tt[-NW[112]]] === tt[NW[6]][tt[-NW[112]] + NW[0]];) tt[-NW[112]]++;
+                 for (; tt[-NW[112]] < tt[-NW[113]] && tt[NW[6]][tt[-NW[113]]] === tt[NW[6]][tt[-NW[113]] - NW[0]];) tt[-NW[113]]--;
+                 OW(tt[-NW[112]]++, tt[-NW[113]]--)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5307-L5314` → after: `L5196-L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5196-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5196-L5244) · [Before (L5307-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5307-L5314)

```diff
-           bb === jV[2] || Xw || (Xw = sb((() => {
-             if (mw !== jV[10] && (0, YH.N)(bb) !== mw) return jV[27];
-             for (let wb = jV[1]; wb < hw[jV[0]]; wb++)
-               if ((0, YH[jV[69]])(YH[jV[79]], bb, [hw[wb]])) return jV[27];
-             for (let wb = jV[1]; wb < zw[jV[0]]; wb++)
-               if (bb[zw[wb]] !== jV[2] && bb[zw[wb]] !== jV[10]) return jV[27];
-             return jV[7]
-           })))
+           if (bt === NW[4] || Yj) {
+             function dt(...tt) {
+               function jt(...tt) {
+                 return tt[NW[1]] = NW[0], tt[NW[6]][NW[0]] * NW[116] + (tt[NW[6]][NW[6]] < NW[6] ? NW[115] | tt[NW[6]][NW[6]] : tt[NW[6]][NW[6]])
+               }
+ 
+               function bt(...tt) {
+                 switch (tt[NW[1]] = NW[0], ((tt[NW[6]] & NW[115]) !== NW[6]) * NW[0] + (tt[NW[6]] < NW[6]) * NW[2]) {
+                   case NW[6]:
+                     return [tt[NW[6]] % NW[115], Math.trunc(tt[NW[6]] / NW[116])];
+                   case NW[0]:
+                     return [tt[NW[6]] % NW[115] - NW[115], Math.trunc(tt[NW[6]] / NW[116]) + NW[0]];
+                   case NW[2]:
+                     return [((tt[NW[6]] + NW[115]) % NW[115] + NW[115]) % NW[115], Math.round(tt[NW[6]] / NW[116])];
+                   case NW[5]:
+                     return [tt[NW[6]] % NW[115], Math.trunc(tt[NW[6]] / NW[116])]
+ ... (33 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5316-L5324` → after: `L5246-L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5246-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5246-L5254) · [Before (L5316-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5316-L5324)

```diff
-         jw = (0, YH[jV[15]])("RXZlbnQ=");
-       let Kw = RM[jV[80]][jV[96]],
-         rw = jV[1];
-       const Rw = () => rw++ === jV[9] ? (rw = jV[1], tb(jV[7]) ? RM[jV[52]].CheckFuncHit : jV[1]) : jV[1],
-         Dw = (0, YH[jV[48]])(jV[2]),
-         Yw = eb[jV[0]];
-       for (let lb = jV[1]; lb < Yw; lb++) {
-         const bb = (0, YH[jV[69]])(YH.db, eb, [lb]);
-         Dw[lb] = bb >= 99 && bb <= jV[19] ? bb : jV[1]
+         vj = (NW[6], sq[NW[7]])("RXZlbnQ=");
+       let Oj = Ob[NW[130]][NW[147]],
+         Sj = NW[6];
+       const Mj = () => Sj++ === NW[15] ? (Sj = NW[6], It(NW[16]) ? Ob[NW[63]].CheckFuncHit : NW[6]) : NW[6],
+         Hj = (NW[6], sq[NW[26]])(NW[4]),
+         cj = dt[NW[1]];
+       for (let Qt = NW[6]; Qt < cj; Qt++) {
+         const tt = (NW[6], sq[NW[35]])(sq.fb, dt, [Qt]);
+         Hj[Qt] = tt >= 99 && tt <= 122 ? tt : NW[6]
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5327` → after: `L5257-L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5257-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5257-L5265) · [Before (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5327)

```diff
-           return bb[jV[0]] = jV[4], typeof bb[jV[1]] === jV[67] + jV[68] && (0, YH[jV[69]])(YH.W, bb[jV[3]], [(wb = bb[jV[1]], (0, YH.l)(YH.C, wb, []))]) !== jV[2];
+           return tt[NW[1]] = NW[2], "kXGl1J" in vW && function(...tt) {
+             OW(tt[NW[1]] = NW[6], tt[NW[37]] = function(...tt) {
+               for (OW(tt[NW[1]] = NW[0], tt[-NW[56]] = NW[6], tt[NW[2]] = {}, tt[NW[5]] = NW[6], tt[NW[21]] = NW[6], tt[NW[132]] = NW[6], tt[-NW[119]] = tt[NW[6]].length), tt[NW[61]] = NW[6]; tt[NW[61]] < tt[-NW[119]]; tt[NW[61]]++) {
+                 for (OW(tt[NW[2]] = {}, tt[NW[5]] = NW[6], tt[NW[21]] = NW[0]), tt[NW[72]] = tt[NW[61]] + NW[0]; tt[NW[72]] < tt[-NW[119]]; tt[NW[72]]++) tt[NW[6]][tt[NW[61]]].x !== tt[NW[6]][tt[NW[72]]].x || tt[NW[6]][tt[NW[61]]].y !== tt[NW[6]][tt[NW[72]]].y ? (tt[NW[6]][tt[NW[ … [truncated]
+                 OW(tt[NW[5]] += tt[NW[21]], tt[-NW[56]] = Math.max(tt[-NW[56]], tt[NW[5]]))
+               }
+               return tt[-NW[56]]
+             }, console.log(tt[NW[37]]))
+           }(), typeof tt[NW[6]] === NW[33] + NW[34] && (NW[6], sq[NW[35]])(sq.W, tt[NW[0]], [(jt = tt[NW[6]], (0, sq.k)(sq.A, jt, []))]) !== NW[4];
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5333-L5335` → after: `L5271-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5271-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5271-L5273) · [Before (L5333-L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5333-L5335)

```diff
-           [zV["Dispat" + jV[81] + jV[75]], () => !Zw(EventTarget[jV[70] + jV[71]][jV[82] + jV[81] + jV[75]], fw)],
-           [zV.PerformanceNow, () => !Zw(performance[jV[83]], Aw)],
-           [zV.DateNow, () => !Zw(Date[jV[83]], Aw)]
+           [lW["Dispat" + NW[133] + NW[110]], () => !sj(EventTarget[NW[68] + NW[69]][NW[134] + NW[133] + NW[110]], mj)],
+           [lW.PerformanceNow, () => !sj(performance[NW[136]], ej)],
+           [lW["DateNo" + NW[135]], () => !sj(Date[NW[136]], ej)]
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5337-L5338` → after: `L5275-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5275-L5276) · [Before (L5337-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5337-L5338)

```diff
-         Jw = (0, YH[jV[48]])(jV[2]);
-       let Sw = jV[1];
+         Gj = (NW[6], sq[NW[26]])(NW[4]);
+       let xj = NW[6];
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5341-L5342` → after: `L5279-L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5279-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5279-L5280) · [Before (L5341-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5341-L5342)

```diff
-           rV(bb[jV[0]] = jV[1], bb[jV[14]] = jV[2]);
-           const wb = FV((() => (bb[jV[14]] = Ub(jV[27]), bb[jV[14]] !== jV[2])));
+           OW(tt[NW[1]] = NW[6], tt[NW[32]] = NW[4]);
+           const jt = oW((() => (tt[NW[32]] = pt(NW[18]), tt[NW[32]] !== NW[4])));
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5344` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5282) · [Before (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5344)

```diff
-           return bb[jV[14]] !== jV[2] && Cb === jV[2] && (Mb = bb[jV[14]][jV[39]], eb = bb[jV[14]][jV[40]], Cb = (0, yp.w)(IV(Mb, eb))), wb
+           return tt[NW[32]] !== NW[4] && Tt === NW[4] && (bt = tt[NW[32]][NW[11]], dt = tt[NW[32]][NW[12]], Tt = (0, fK.A)(JW(bt, dt))), jt
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5346-L5347` → after: `L5284-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5284-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5284-L5285) · [Before (L5346-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346-L5347)

```diff
-         [jV[84] + jV[85]]: (...bb) => {
-           bb[jV[0]] = jV[1];
+         [NW[137] + NW[138]]: (...tt) => {
+           tt[NW[1]] = NW[6];
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5349-L5352` → after: `L5287-L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5287-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5287-L5290) · [Before (L5349-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5349-L5352)

```diff
-           if (wb === jV[4]) return jV[4];
-           if (jb[gw]) return jV[8];
-           const Mb = sV((() => Hb[lw] ? jV[12] : jV[1]));
-           return Mb !== jV[1] ? Mb === jV[12] ? jV[12] : jV[1] : wb === BV ? jV[1] : wb === jV[11] ? jV[11] : (hb(), eb = Function[jV[70] + jV[71]], pb = jV[91], Vb = (...bb) => (bb[jV[0]] = jV[3], bb[jV[1]].writable !== jV[27]), FV((() => {
+           if (jt === NW[2]) return NW[2];
+           if (Nt[aj]) return NW[5];
+           const bt = iW((() => qt[Qj] ? NW[21] : NW[6]));
+           return bt !== NW[6] ? bt === NW[21] ? NW[21] : NW[6] : jt === rW ? NW[6] : jt === NW[17] ? NW[17] : (zt(), dt = Function[NW[68] + NW[69]], Kt = NW[143], Wt = (...tt) => (tt[NW[1]] = NW[0], tt[NW[6]].writable !== NW[18]), oW((() => {
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5355` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5293) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5355)

```diff
-           })) ? jV[26] : jV[1]);
+           })) ? NW[61] : NW[6]);
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5359-L5360` → after: `L5297-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5297-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5297-L5298) · [Before (L5359-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5359-L5360)

```diff
-         [jV[86] + "tSubChanged"]: (...bb) => {
-           if (bb[jV[0]] = jV[1], ub === ab || Qb) return jV[7];
+         [NW[139] + "tSubChanged"]: () => {
+           if (Ft === Xt || Pt) return NW[16];
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5364-L5368` → after: `L5302-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5302-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5302-L5306) · [Before (L5364-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5364-L5368)

```diff
-         dg: (...bb) => {
-           rV(bb[jV[0]] = jV[1], bb[jV[35]] = Yw);
-           for (let wb = jV[1]; wb < Ww[jV[0]] + Sw; wb++) {
-             const Mb = wb < Ww[jV[0]] ? Ww[wb] : Jw[wb - Ww[jV[0]]];
-             Mb[jV[1]] < bb[jV[35]] && sb(Mb[jV[3]]) && (bb[jV[35]] = Mb[jV[1]])
+         ED: () => {
+           let tt = cj;
+           for (let jt = NW[6]; jt < Uj[NW[1]] + xj; jt++) {
+             const bt = jt < Uj[NW[1]] ? Uj[jt] : Gj[jt - Uj[NW[1]]];
+             bt[NW[6]] < tt && it(bt[NW[0]]) && (tt = bt[NW[6]])
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5370` → after: `L5308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5308) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5370)

```diff
-           return bb[jV[35]] < Yw ? Dw[bb[jV[35]]] : jV[1]
+           return tt < cj ? Hj[tt] : NW[6]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5372-L5376` → after: `L5310-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5310-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5310-L5314) · [Before (L5372-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5372-L5376)

```diff
-         lI: () => nb ? MM[jV[69]] : jV[38],
-         [jV[87] + jV[88] + "Subs"]: (...bb) => {
-           bb[jV[0]] = jV[1];
-           const wb = lb[jV[95]].zB[jV[87] + jV[88]];
-           return typeof wb === jV[89] && wb > jV[1] ? wb > jV[90] ? jV[90] : wb : jV[1]
+         CC: () => kt ? bb.j : NW[72],
+         [NW[140] + NW[141] + "Subs"]: (...tt) => {
+           tt[NW[1]] = NW[6];
+           const jt = Qt[NW[35]].JR[NW[140] + NW[141]];
+           return typeof jt === NW[142] && jt > NW[6] ? jt > NW[84] ? NW[84] : jt : NW[6]
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5378-L5385` → after: `L5316-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5316-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5316-L5322) · [Before (L5378-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5378-L5385)

```diff
-         ["getCom" + jV[102]]: (...bb) => {
-           rV(bb[jV[0]] = jV[1], bb[jV[28]] = jV[10], Tb = jV[1]);
-           for (let Mb = jV[1]; Mb < cb; Mb++) pw(Db[Mb], jV[27]);
-           for (let Mb = jV[1]; Mb < Lw[jV[0]]; Mb++) jb[Lw[Mb][jV[1]]] && pw(Lw[Mb][jV[3]], jV[27]);
-           const wb = sV((() => EV(atob[jV[91]](), Ib) ? jV[1] : jV[3]));
-           wb === jV[3] && pw("g", jV[27]), hb();
-           const eb = wb === BV ? BV : sV(((...bb) => {
-             bb[jV[0]] = jV[1];
+         ["getCom" + NW[151]]: (...tt) => {
+           OW(tt[NW[1]] = NW[6], tt[NW[14]] = NW[3], At = NW[6]);
+           for (let bt = NW[6]; bt < Ht; bt++) Wj(Mt[bt], NW[18]);
+           for (let bt = NW[6]; bt < Cj[NW[1]]; bt++) Nt[Cj[bt][NW[6]]] && Wj(Cj[bt][NW[0]], NW[18]);
+           const jt = iW((() => nW(atob[NW[143]](), Jt) ? NW[6] : NW[0]));
+           jt === NW[0] && Wj(NW[63], NW[18]), zt();
+           const dt = jt === rW ? rW : iW((() => {
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5387` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5324) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5387)

```diff
-             return wb === jV[10] ? BV : wb[jV[92]] !== jV[10] ? jV[3] : jV[1]
+             return tt === NW[3] ? rW : tt[NW[144]] !== NW[3] ? NW[0] : NW[6]
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5389` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5389)

```diff
-           eb === jV[3] && pw(jV[31], jV[27]);
+           dt === NW[0] && Wj(NW[23], NW[18]);
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5391` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5328) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5391)

```diff
-           for (let Mb = jV[1]; Mb < Iw[jV[0]] && !Hb; Mb++) jb[Iw[Mb][jV[1]]] && pw(Iw[Mb][jV[3]], jV[27]);
+           for (let bt = NW[6]; bt < Jj[NW[1]] && !qt; bt++) Nt[Jj[bt][NW[6]]] && Wj(Jj[bt][NW[0]], NW[18]);
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5393-L5394` → after: `L5330-L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5330-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5330-L5331) · [Before (L5393-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5393-L5394)

```diff
-           bb[jV[93]] = jV[2], cb === jV[1] && (Zb > jV[1] ? bb[jV[93]] = Yb[jV[1]] : Wb ? bb[jV[93]] = "fp" : pb || (bb[jV[93]] = jb[Ow] ? jV[76] : jb[Uw] ? jV[94] : jV[2]));
-           for (let Mb = jV[1]; Mb < Cw[jV[0]] && !Hb; Mb++) jb[Cw[Mb][jV[1]]] && pw(Cw[Mb][jV[3]], jV[27]);
+           tt[NW[36]] = NW[4], Ht === NW[6] && (st > NW[6] ? tt[NW[36]] = ct[NW[6]] : Ut ? tt[NW[36]] = "fp" : Kt || (tt[NW[36]] = Nt[Vj] ? NW[81] : Nt[pj] ? NW[31] : NW[4]));
+           for (let bt = NW[6]; bt < Tj[NW[1]] && !qt; bt++) Nt[Tj[bt][NW[6]]] && Wj(Tj[bt][NW[0]], NW[18]);
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5396-L5410` → after: `L5333-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5333-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5333-L5342) · [Before (L5396-L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5396-L5410)

```diff
-             gb = (0, bV[jV[37]])(),
-             lb = gb !== jV[2] && (0, Qw[jV[78]])(gb);
-           lb && !Hb && pw(gb, jV[7]), qb && pw("ix", jV[7]), Rb && pw("il", jV[7]);
-           for (let Mb = jV[1]; Mb < Zb; Mb++) pw(Yb[Mb], jV[27]);
-           for (let Mb = jV[1]; Mb < Ew[jV[0]]; Mb++) jb[Ew[Mb][jV[1]]] && pw(Ew[Mb][jV[3]], jV[27]);
-           jb[Fw] && pw("mk:lk", jV[27]);
-           const Lb = ((...bb) => {
-             bb[jV[0]] = jV[3];
-             for (let wb = jV[1]; wb < sw[jV[0]]; wb++)
-               if (bb[jV[1]] === sw[wb]) return sw[wb];
-             return jV[2]
-           })(jb[Bw]);
-           if (Lb !== jV[2] && pw(Lb, jV[27]), Mb !== jV[2] && zb(Mb.emitReplaced) === jV[27] && pw("mk:em", jV[27]), Xw && pw("3s", jV[7]), YH.Z && pw("3b", jV[7]), hb(), mb && pw("3d", jV[7]), Hb && pw("3g", jV[7]), gb === jV[2] || lb || pw(gb, jV[7]), Cb !== jV[2] && pw(Cb, jV[ … [truncated]
-             const bb = zb(Mb[jV[84] + "mMeshHitStac" + jV[95]]);
-             typeof bb === jV[55] && (Bb = function(bb, wb, Mb) {
+             Dt = (NW[6], jW[NW[22]])(),
+             Qt = Dt !== NW[4] && (NW[6], Zj[NW[31]])(Dt);
+           Qt && !qt && Wj(Dt, NW[16]), gt && Wj("ix", NW[16]), St && Wj("il", NW[16]);
+           for (let bt = NW[6]; bt < st; bt++) Wj(ct[bt], NW[18]);
+           for (let bt = NW[6]; bt < nj[NW[1]]; bt++) Nt[nj[bt][NW[6]]] && Wj(nj[bt][NW[0]], NW[18]);
+           Nt[oj] && Wj("mk:lk", NW[18]);
+           const Ct = Rj(Nt[rj]);
+           if (Ct !== NW[4] && Wj(Ct, NW[18]), bt !== NW[4] && lt(bt.emitReplaced) === NW[18] && Wj("mk:em", NW[18]), Yj && Wj("3s", NW[16]), sq.X && Wj("3b", NW[16]), zt(), Rt && Wj("3d", NW[16]), qt && Wj("3g", NW[16]), Dt === NW[4] || Qt || Wj(Dt, NW[16]), Tt !== NW[4] && Wj(Tt … [truncated]
+             const tt = lt(bt[NW[137] + "mMeshHitStac" + NW[35]]);
+             typeof tt === NW[30] && (rt = function(tt, jt, bt) {
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5413-L5414` → after: `L5345-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345-L5346) · [Before (L5413-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5413-L5414)

```diff
-               return (0, yp.k)(IV(bb, eb < Mb ? wb[eb] : null))
-             }(bb, Ob, Ob[jV[0]] - jV[3]))
+               return (0, fK.o)(JW(tt, dt < bt ? jt[dt] : null))
+             }(tt, Vt, Vt[NW[1]] - NW[0]))
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5417-L5420` → after: `L5349-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5349-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5349-L5352) · [Before (L5417-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5417-L5420)

```diff
-           if (Bb !== jV[2] && pw(Bb, jV[7]), Eb === jV[2] && MM[jV[31]] !== jV[2] && rV((Ub = MM[jV[31]], Eb = (0, yp.i)(tV(Ub).reader)), Fb = CV(MM[jV[31]], zb((() => MM[jV[35]] === jV[2] ? jV[2] : (0, YH.hb)(MM[jV[35]]))))), Eb !== jV[2] && pw(Eb, jV[7]), Fb !== jV[2] && pw(Fb, … [truncated]
-           if (bb[jV[93]] === jV[2] && ob[jV[1]] && !(0, yp[jV[66]])(yb[jV[1]]))
-             for (let Mb = jV[3]; Mb < Vb; Mb++)
-               if (ob[Mb] && (0, yp[jV[66]])(yb[Mb])) {
+           if (rt !== NW[4] && Wj(rt, NW[16]), nt === NW[4] && bb[NW[24]] !== NW[4] && OW((pt = bb[NW[24]], nt = (0, fK.k)(IW(pt).reader)), ot = TW(bb[NW[24]], lt((() => bb[NW[37]] === NW[4] ? NW[4] : (NW[6], sq.jb)(bb[NW[37]]))))), nt !== NW[4] && Wj(nt, NW[16]), ot !== NW[4] &&  … [truncated]
+           if (tt[NW[36]] === NW[4] && wt[NW[6]] && !(NW[6], fK[NW[31]])(ft[NW[6]]))
+             for (let bt = NW[0]; bt < Wt; bt++)
+               if (wt[bt] && (NW[6], fK[NW[31]])(ft[bt])) {
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5422-L5423` → after: `L5354-L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5354-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5354-L5355) · [Before (L5422-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5422-L5423)

```diff
-                 for (let wb = Mb; wb > jV[1]; wb--) rV(yb[wb] = yb[wb - jV[3]], ob[wb] = ob[wb - jV[3]]);
-                 rV(yb[jV[1]] = bb, ob[jV[1]] = jV[27]);
+                 for (let jt = bt; jt > NW[6]; jt--) OW(ft[jt] = ft[jt - NW[0]], wt[jt] = wt[jt - NW[0]]);
+                 OW(ft[NW[6]] = tt, wt[NW[6]] = NW[18]);
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5425-L5427` → after: `L5357-L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5357-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5357-L5359) · [Before (L5425-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5425-L5427)

```diff
-               } if (rV(bb[jV[22]] = jV[1], bb[jV[8]] = bb[jV[93]] === jV[2] ? jV[1] : Vb), bb[jV[8]] > jV[1] && gb !== jV[2] && lb && !Hb) {
-             for (let wb = bb[jV[8]]; wb > jV[1]; wb--) rV(yb[wb] = yb[wb - jV[3]], ob[wb] = ob[wb - jV[3]]);
-             rV(yb[jV[1]] = gb, ob[jV[1]] = jV[7], bb[jV[22]] = jV[3], bb[jV[8]]++)
+               } if (OW(tt[-NW[145]] = NW[6], tt[NW[5]] = tt[NW[36]] === NW[4] ? NW[6] : Wt), tt[NW[5]] > NW[6] && Dt !== NW[4] && Qt && !qt) {
+             for (let jt = tt[NW[5]]; jt > NW[6]; jt--) OW(ft[jt] = ft[jt - NW[0]], wt[jt] = wt[jt - NW[0]]);
+             OW(ft[NW[6]] = Dt, wt[NW[6]] = NW[16], tt[-NW[145]] = NW[0], tt[NW[5]]++)
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5429-L5436` → after: `L5361-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5361-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5361-L5368) · [Before (L5429-L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5429-L5436)

```diff
-           if (bb[jV[12]] = jV[1], kb++ % jV[4] === jV[3])
-             for (let Mb = jV[3]; Mb < Tb; Mb++) Vw(Mb) < Vw(bb[jV[12]]) && (bb[jV[12]] = Mb);
-           const tb = yb[bb[jV[12]]];
-           (ob[bb[jV[12]]] ? Mw : ww)[tb] = bw++;
-           const sb = bb[jV[12]] >= bb[jV[22]] && bb[jV[12]] < bb[jV[8]];
-           if (!ob[bb[jV[12]]] || tb === bb[jV[93]] || bb[jV[12]] === jV[1] && !sb) return tb === jV[75] ? (0, yp.y)(jb[tw], yp[jV[35]]) : tb;
-           const Xb = (bb[jV[28]] = bb[jV[93]]) !== jV[2] && void 0 !== bb[jV[28]] ? bb[jV[28]] : yb[jV[1]];
-           return Xb !== ew && rV(ew = Xb, Hw = (0, YH[jV[48]])(jV[2])), Hw[tb] ??= (0, yp[jV[75]])(tb, Xb)
+           if (tt[NW[21]] = NW[6], tj++ % NW[2] === NW[0])
+             for (let bt = NW[0]; bt < At; bt++) Dj(bt) < Dj(tt[NW[21]]) && (tt[NW[21]] = bt);
+           const It = ft[tt[NW[21]]];
+           (wt[tt[NW[21]]] ? dj : bj)[It] = jj++;
+           const it = tt[NW[21]] >= tt[-NW[145]] && tt[NW[21]] < tt[NW[5]];
+           if (!wt[tt[NW[21]]] || It === tt[NW[36]] || tt[NW[21]] === NW[6] && !it) return It === NW[110] ? (NW[6], fK[NW[146]])(Nt[Ij], fK[NW[22]]) : It;
+           const Bt = (tt[NW[14]] = tt[NW[36]]) !== NW[4] && tt[NW[14]] !== void NW[6] ? tt[NW[14]] : ft[NW[6]];
+           return Bt !== qj && OW(qj = Bt, Kj = (NW[6], sq[NW[26]])(NW[4])), Kj[It] ??= (NW[6], fK.y)(It, Bt)
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5439-L5444` → after: `L5371-L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5371-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5371-L5376) · [Before (L5439-L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5439-L5444)

```diff
-       let vw = RM[jV[80]][jV[96]];
-       const Gw = () => Kw !== RM[jV[80]][jV[96]] ? Kw : vw;
-       let qw = jV[1],
-         aw = jV[4],
-         iw = jV[1],
-         uw = jV[1];
+       let Pj = Ob[NW[130]][NW[147]];
+       const uj = () => Oj !== Ob[NW[130]][NW[147]] ? Oj : Pj;
+       let gj = NW[6],
+         Xj = NW[2],
+         Ej = NW[6],
+         Fj = NW[6];
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5448` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5380) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5448)

```diff
-           bb[jV[0]] = jV[3];
+           tt[NW[1]] = NW[0];
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5451-L5455` → after: `L5394-L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5394-L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5394-L5422) · [Before (L5451-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5451-L5455)

```diff
-             if (typeof wb === jV[67] + jV[68] && !(bb[jV[1]] instanceof wb) && !(0, YH.F)(bb[jV[1]])) return Kw = RM[jV[80]].NotEvent, jV[1];
-             if (bb[jV[1]].isTrusted === jV[7]) return jV[1];
-             let Mb = jV[1];
-             for (const eb in bb[jV[1]]) Mb++;
-             return Mb < jV[47] ? (Kw = RM[jV[80]]["FewPropertie" + jV[15]], jV[1]) : Rw()
+             if (typeof bt === NW[33] + NW[34] && !(tt[NW[6]] instanceof bt) && !(NW[6], sq[NW[146]])(tt[NW[6]])) {
+               function Kt(...tt) {
+                 var jt;
+                 OW(tt[NW[1]] = NW[6], jt = function(tt) {
+                   OW(this.EJ = tt, this.length = NW[6], this.map = {}, this.head = NW[4], this.tail = NW[4])
+                 }, jt.prototype.get = function(...tt) {
+                   var jt;
+                   return OW(tt[NW[1]] = NW[0], jt = this.map[tt[NW[6]]]), jt ? (this.remove(jt), this.insert(jt.key, jt.val), jt.val) : -NW[0]
+                 }, jt.prototype.put = function(...tt) {
+                   OW(tt[NW[1]] = NW[2], this.map[tt[NW[6]]] ? (this.remove(this.map[tt[NW[6]]]), this.insert(tt[NW[6]], tt[NW[0]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(tt[NW[6]], tt[NW[0]])) : (this.insert(tt[NW[6]], tt[NW[0]]), this.length++))
+                 }, jt.prototype.remove = function(tt) {
+                   var jt, bt = tt.prev;
+                   (jt = tt.next) && (jt.prev = bt), bt && (bt.next = jt), this.head === tt && (this.head = jt), this.tail === tt && (this.tail = bt), delete this.map[tt.key]
+                 }, jt.prototype.insert = function(...tt) {
+                   OW(tt[NW[1]] = NW[2], tt[NW[14]] = new List(tt[NW[6]], tt[NW[0]]), this.tail ? (this.tail.next = tt[NW[14]], tt[NW[14]].prev = this.tail, this.tail = tt[NW[14]]) : (this.tail = tt[NW[14]], this.head = tt[NW[14]]), this.map[tt[NW[6]]] = tt[NW[14]])
+                 }, console.log(jt))
+ ... (13 more added lines; see GitHub link above)
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5457` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5424) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457)

```diff
-           return jV[1]
+           return NW[6]
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5459` → after: `L5426-L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5426-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5426-L5434) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5459)

```diff
-         checkPadCall: () => {
+         checkPadCall: (...tt) => {
+           tt[NW[1]] = NW[6], "LTmTEK" + NW[24] in vW && function(...tt) {
+             OW(tt[NW[1]] = NW[6], tt[NW[14]] = function(jt, bt, dt) {
+               var qt = {};
+               return dt.length !== jt.length + bt.length ? NW[16] : tt[-NW[131]](jt, bt, dt, NW[6], NW[6], NW[6], qt)
+             }, tt[-NW[131]] = function(...jt) {
+               return OW(jt[NW[1]] = NW[61], jt[NW[14]] = NW[16]), jt[NW[15]] >= jt[NW[2]].length ? NW[18] : jt[NW[17]]["" + jt[NW[5]] + jt[NW[21]] + jt[NW[15]]] !== NW[3] ? jt[NW[17]]["" + jt[NW[5]] + jt[NW[21]] + jt[NW[15]]] : (jt[NW[2]][jt[NW[15]]] === jt[NW[6]][jt[NW[5]]] && j … [truncated]
+             }, console.log(tt[NW[14]]))
+           }();
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5463` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5438) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5463)

```diff
-             return jV[1]
+             return NW[6]
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5468` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5443) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5468)

```diff
-           rV(bb[jV[0]] = jV[4], bb[jV[6]] = jV[10]);
+           OW(tt[NW[1]] = NW[2], tt[-NW[55]] = NW[3]);
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5470` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5445) · [Before (L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5470)

```diff
-             bb[jV[6]] = bb[jV[3]]()
+             tt[-NW[55]] = tt[NW[0]]()
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5472` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5447) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5472)

```diff
-           Jw[Sw++] = [bb[jV[1]], () => !wb || bb[jV[3]]() !== bb[jV[6]]]
+           Gj[xj++] = [tt[NW[6]], () => !jt || tt[NW[0]]() !== tt[-NW[55]]]
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5474-L5475` → after: `L5449-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5449-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5449-L5450) · [Before (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5474-L5475)

```diff
-         sO: (...bb) => {
-           bb[jV[0]] = jV[1];
+         BJ: (...tt) => {
+           tt[NW[1]] = NW[6];
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5478-L5483` → after: `L5453-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5453-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5453-L5458) · [Before (L5478-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478-L5483)

```diff
-             if (rV(bb[jV[0]] = jV[3], bb[jV[6]] = jV[10], bb[jV[14]] = jV[10]), Mb !== jV[2]) {
-               const wb = zb(Mb.Sg),
-                 eb = "v3" === wb ? jV[8] : "v5" === wb ? jV[9] : "v6" === wb ? jV[11] : jV[4];
-               eb !== jV[4] && (aw = eb);
-               const Hb = zb(Mb["inbuil" + jV[100] + jV[101]]);
-               typeof Hb === jV[89] && Hb >= jV[1] && Hb <= jV[97] && (Hb | jV[1]) === Hb && (iw = Hb), rV(bb[jV[6]] = zb(Mb.reflectApplyHit), bb[jV[14]] = zb(Mb.definerHit))
+             if (OW(tt[NW[1]] = NW[0], tt[NW[14]] = NW[3], tt[NW[2]] = NW[3]), bt !== NW[4]) {
+               const jt = lt(bt.UD),
+                 dt = "v3" === jt ? NW[5] : "v5" === jt ? NW[15] : "v6" === jt ? NW[17] : NW[2];
+               dt !== NW[2] && (Xj = dt);
+               const qt = lt(bt["inbuil" + NW[149] + NW[150]]);
+               typeof qt === NW[142] && qt >= NW[6] && qt <= NW[76] && (qt | NW[6]) === qt && (Ej = qt), OW(tt[NW[14]] = lt(bt.reflectApplyHit), tt[NW[2]] = lt(bt.definerHit))
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5485-L5488` → after: `L5460-L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5460-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5460-L5463) · [Before (L5485-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485-L5488)

```diff
-             const wb = bb[jV[1]] ? 15 : "11" === bb[jV[14]] ? jV[97] : "13" === bb[jV[14]] ? 13 : bb[jV[6]] !== jV[10] && bb[jV[6]] !== jV[2] ? jV[4] : "10" === bb[jV[14]] ? jV[47] : "12" === bb[jV[14]] ? 12 : jV[1];
-             wb !== jV[1] && (uw = wb)
-           })(wb), qw++ % 10 === jV[1] && (xw(), FV((() => !EV(Hb[pb][jV[91]][jV[91]](), Ib))) && (vw = vw === RM[jV[80]][jV[98]] ? RM[jV[80]][jV[98]] : RM[jV[80]].Fr), FV((() => !EV(Hb[pb][jV[91]](), Ib))) && (vw = RM[jV[80]][jV[98]])), {
-             flags: wb ? RM[jV[52]].Butto : jV[1],
+             const jt = tt[NW[6]] ? NW[60] : "11" === tt[NW[2]] ? NW[76] : "13" === tt[NW[2]] ? 13 : tt[NW[14]] !== NW[3] && tt[NW[14]] !== NW[4] ? NW[2] : "10" === tt[NW[2]] ? NW[25] : "12" === tt[NW[2]] ? NW[47] : NW[6];
+             jt !== NW[6] && (Fj = jt)
+           })(jt), gj++ % 10 === NW[6] && (Nj(), oW((() => !nW(qt[Kt][NW[143]][NW[143]](), Jt))) && (Pj = Pj === Ob[NW[130]][NW[148]] ? Ob[NW[130]][NW[148]] : Ob[NW[130]].Fr), oW((() => !nW(qt[Kt][NW[143]](), Jt))) && (Pj = Ob[NW[130]][NW[148]])), {
+             flags: jt ? Ob[NW[63]].Butto : NW[6],
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5490-L5493` → after: `L5465-L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5465-L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5465-L5468) · [Before (L5490-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5490-L5493)

```diff
-               [RM[jV[99]].PhysicsVersion, aw],
-               [RM[jV[99]]["Inbuil" + jV[100] + jV[101]], iw],
-               [RM[jV[99]]["AltCom" + jV[102]], uw],
-               [RM[jV[99]]["ProbeUsedPro" + jV[48]], Gw()]
+               [Ob[NW[75]].PhysicsVersion, Xj],
+               [Ob[NW[75]]["Inbuil" + NW[149] + NW[150]], Ej],
+               [Ob[NW[75]]["AltCom" + NW[151]], Fj],
+               [Ob[NW[75]]["ProbeUsedPro" + NW[152]], uj()]
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5501` → after: `L5476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5476) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5501)

```diff
-       cV = qM.d,
+       HW = ub.g,
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5620` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5595) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5620)

```diff
-               Hb = XM(eb > 0 ? wb / eb : wb > 0 ? lb.volume : 0),
+               qt = lb(dt > 0 ? jt / dt : jt > 0 ? Qt.volume : 0),
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5650` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5625) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5650)

```diff
-     }((0, eM.b)(), !0);
+     }((0, db.e)(), !0);
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5653` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5628) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5653)

```diff
-         client: String(Zw.e)
+         client: String(cj.c)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5697` → after: `L5672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5672) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5697)

```diff
-           console.error(`${RV} a startup listener threw`, wb)
+           console.error(`${SW} a startup listener threw`, jt)
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5777` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5752) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5777)

```diff
-       console.warn(`${RV} chunk cancels from the server this session: ${bb}`)
+       console.warn(`${SW} chunk cancels from the server this session: ${tt}`)
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5792` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5767) · [Before (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5792)

```diff
-     const eL = new Ke.c(new dM.d);
+     const qQ = new Od.d(new Fb.c);
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5799` → after: `L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5774) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5799)

```diff
-         this.iI = bb, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.dg = !1
+         this.kC = tt, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ED = !1
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5808` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5783) · [Before (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5808)

```diff
-         (0, LM.b)(bb) && (this.lossPending = !1);
+         (0, Qb.d)(tt) && (this.lossPending = !1);
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5810` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5785) · [Before (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5810)

```diff
-         this.lastFrameMs = Mb, this.lossPending && wb && (0, LM.g)(bb) ? (null === this.undrawnSinceMs || eb > 1e3) && (this.undrawnSinceMs = Mb) : this.undrawnSinceMs = null, this.show(this.dg || null !== this.undrawnSinceMs && Mb - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = bt, this.lossPending && jt && (0, Qb.i)(tt) ? (null === this.undrawnSinceMs || dt > 1e3) && (this.undrawnSinceMs = bt) : this.undrawnSinceMs = null, this.show(this.ED || null !== this.undrawnSinceMs && bt - this.undrawnSinceMs >= 2e3)
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5813` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5788) · [Before (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5813)

```diff
-         this.dg = bb, this.show(bb || this.shown)
+         this.ED = tt, this.show(tt || this.shown)
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5816` → after: `L5791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5791) · [Before (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5816)

```diff
-         this.dg = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.ED = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5819` → after: `L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5794) · [Before (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5819)

```diff
-         bb !== this.shown && (this.shown = bb, this.iI(bb))
+         tt !== this.shown && (this.shown = tt, this.kC(tt))
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5822` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5797) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5822)

```diff
-       lb.k.iI(Cb.j, bb)
+       Qt.k.kC(Tt.l, tt)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5827-L5828` → after: `L5802-L5803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5802-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5802-L5803) · [Before (L5827-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5827-L5828)

```diff
-           let wb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CM.k;
-           this.iI = bb, this.hidden = wb, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ib.e;
+           this.kC = tt, this.hidden = jt, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5831` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5806) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5831)

```diff
-           this.end(), this.countdown = new CM.e(15e3, (() => {
+           this.end(), this.countdown = new Ib.b(15e3, (() => {
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5843` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5818) · [Before (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5843)

```diff
-           bb !== this.stuck && (this.stuck = bb, this.iI(bb))
+           tt !== this.stuck && (this.stuck = tt, this.kC(tt))
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5846` → after: `L5821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5821) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5846)

```diff
-         lb.k.iI(Cb.e, bb)
+         Qt.k.kC(Tt.h, tt)
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5851` → after: `L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5826) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5851)

```diff
-           this.bO = bb, this.now = wb, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.KJ = tt, this.now = jt, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5861` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5836) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5861)

```diff
-           (0, LM.g)(bb) && wb && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, Qb.i)(tt) && jt && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5868` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5843) · [Before (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5868)

```diff
-           return null !== wb && bb - wb.atMs < 3e4 ? wb : null
+           return null !== jt && tt - jt.atMs < 3e4 ? jt : null
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5878` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853) · [Before (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878)

```diff
-               firstLostAtMs: null !== (wb = null === eb || void 0 === eb ? void 0 : eb.firstLostAtMs) && void 0 !== wb ? wb : bb.lostAtMs,
+               firstLostAtMs: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.firstLostAtMs) && void 0 !== jt ? jt : tt.lostAtMs,
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5882` → after: `L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5857) · [Before (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5882)

```diff
-             this.bO(`webgl_restored_${Hb}_${bb.delay}`, `WebGL2 context restored (${Hb}, wasm)`)
+             this.KJ(`webgl_restored_${qt}_${tt.delay}`, `WebGL2 context restored (${qt}, wasm)`)
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5890` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5865) · [Before (L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5890)

```diff
-               eb = null === Mb ? bb.delay : (0, IM.l)(this.now() - Mb.firstLostAtMs),
+               dt = null === bt ? tt.delay : (0, Cb.h)(this.now() - bt.firstLostAtMs),
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5892` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5867) · [Before (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5892)

```diff
-             this.bO(`webgl_rejoin_${Hb}_${eb}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.KJ(`webgl_rejoin_${qt}_${dt}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5900` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5875) · [Before (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5900)

```diff
-             delay: (0, IM.l)(this.now() - bb),
+             delay: (0, Cb.h)(this.now() - tt),
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5908` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5883) · [Before (L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5908)

```diff
-           this.deps = bb, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = tt, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5943` → after: `L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5918) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5943)

```diff
-             eb = () => this.lastLostAtMs + pM.d + 5e3,
+             dt = () => this.lastLostAtMs + Kb.c + 5e3,
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5979-L5980` → after: `L5954-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5954-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5954-L5955) · [Before (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5979-L5980)

```diff
-             } = (0, OM.h)(bb, wb - Mb);
-             this.deps.bO(eb, Hb)
+             } = (0, Jb.k)(tt, jt - bt);
+             this.deps.KJ(dt, qt)
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5984` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5959) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5984)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(OM.c)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Jb.b)
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5987` → after: `L5962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5962) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5987)

```diff
-           this.storage.setItem(OM.c, bb)
+           this.storage.setItem(Jb.b, tt)
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5990-L5991` → after: `L5965-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5965-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5965-L5966) · [Before (L5990-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L5990-L5991)

```diff
-         bO: Oe.reportRenderRecovery,
-         probe: () => tM("rust_webgl1" === (0, Up.D)()),
+         KJ: Vd.reportRenderRecovery,
+         probe: () => pb("rust_webgl1" === (0, IK.K)()),
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6015` → after: `L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5990) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6015)

```diff
-       return Mg ??= Promise.all([Mb.e(177), Mb.e(91), Mb.e(225), Mb.e(158), Mb.e(246), Mb.e(245), Mb.e(244), Mb.e(223), Mb.e(50), Mb.e(161), Mb.e(243), Mb.e(72)]).then((() => Mb(45163))).then((bb => (wg = bb, Object.assign(globalThis, {
+       return dD ??= Promise.all([bt.e(177), bt.e(91), bt.e(225), bt.e(158), bt.e(246), bt.e(245), bt.e(244), bt.e(223), bt.e(50), bt.e(161), bt.e(243), bt.e(72)]).then((() => bt(45276))).then((tt => (bD = tt, Object.assign(globalThis, {
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6023` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6023)

```diff
-       return bg ??= Mb.e(70).then((() => Mb(54868))).catch((bb => {
+       return jD ??= bt.e(70).then((() => bt(55030))).catch((tt => {
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6049-L6050` → after: `L6024-L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6024-L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6024-L6025) · [Before (L6049-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6049-L6050)

```diff
-       kV || (kV = !0, Vp.f.setHost(new zL), (0, Ee.m)(), Mp.i.setFollower(AI), Object.assign(globalThis, {
-         bloxdPreviews: Vp.f
+       tD || (tD = !0, aK.g.setHost(new lQ), (0, nd.p)(), qK.e.setFollower(eC), Object.assign(globalThis, {
+         bloxdPreviews: aK.g
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6063` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6038) · [Before (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063)

```diff
-       TV = !0, tL = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), CL = !tL, console.info(`${RV} starting`), oV || (oV = !0, (0, Cb.U)(new BM(PL, MI, sL)), (0, Ub.l)(new sM), (0, Cb.Q)(new mM((() => performance.now() - ag))), (0, Cb.I)()),  … [truncated]
+       AW = !0, IQ = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), TQ = !IQ, console.info(`${SW} starting`), wW || (wW = !0, (0, Tt.S)(new ob(LQ, dC, iQ)), (0, pt.r)(new rb), (0, Tt.O)(new ib((() => performance.now() - XD))), (0, Tt.G)()),  … [truncated]
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6066` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6041) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6066)

```diff
-         wb = xV("q94l226iig", (() => {
+         jt = YW("c5y8t0135zb", (() => {
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6068` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6043) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6068)

```diff
-           return null !== (bb = null === (wb = Fg) || void 0 === wb ? void 0 : wb.ws) && void 0 !== bb ? bb : null
+           return null !== (tt = null === (jt = oD) || void 0 === jt ? void 0 : jt.ws) && void 0 !== tt ? tt : null
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6071` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6046) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6071)

```diff
-         console.error(`${RV} probes`, Hb)
+         console.error(`${SW} probes`, qt)
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6074-L6075` → after: `L6049-L6050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6049-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6049-L6050) · [Before (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6074-L6075)

```diff
-         const bb = (0, zH.n)(),
-           wb = (0, zH.g)();
+         const tt = (0, Bq.l)(),
+           jt = (0, Bq.f)();
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6088` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063) · [Before (L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6088)

```diff
-             lobby: null !== (wb = Mb.get("lobby")) && void 0 !== wb ? wb : null
+             lobby: null !== (jt = bt.get("lobby")) && void 0 !== jt ? jt : null
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6091` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6066) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091)

```diff
-         if (bb) return (0, fw.j)(bb.game) && JI().request(), void RL(bb.game, bb.lobby);
+         if (tt) return (0, sj.m)(tt.game) && GC().request(), void SQ(tt.game, tt.lobby);
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6097` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6072) · [Before (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6097)

```diff
-               await (0, ib.p)(bb), Ol = gI(new WebSocket(wb)), null !== Ol && ep.d.setGame(null), KL()
+               await (0, Et.o)(tt), Va = aC(new WebSocket(jt)), null !== Va && KK.c.setGame(null), vQ()
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6099` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6074) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6099)

```diff
-               console.error(`${RV} ?ws=${wb} did not attach`, Hb)
+               console.error(`${SW} ?ws=${jt} did not attach`, qt)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6106-L6107` → after: `L6081-L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6081-L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6081-L6082) · [Before (L6106-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6106-L6107)

```diff
-         const Ib = (0, Up.O)();
-         let Ub = await (0, Up.J)();
+         const Jt = (0, IK.Y)();
+         let pt = await (0, IK.U)();
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6110` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6110)

```diff
-             return !(0, iw.p)((0, iw.r)(), rI, bb, iw.b) && (0, iw.o)(rI, bb, iw.b)
+             return !(0, Xj.v)((0, Xj.z)(), OC, tt, Xj.d) && (0, Xj.r)(OC, tt, Xj.d)
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6119` → after: `L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6094) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6119)

```diff
-               console.warn(`${RV} ${Mb}: waiting for a WebGL context`);
+               console.warn(`${SW} ${bt}: waiting for a WebGL context`);
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6122` → after: `L6097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6097) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6122)

```diff
-                   sleep: (bb, wb) => (0, kw.c)(bb, wb).catch((() => {})),
+                   sleep: (tt, jt) => (0, Aj.b)(tt, jt).catch((() => {})),
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6124` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6099) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6124)

```diff
-                     const bb = await (0, Up.P)();
+                     const tt = await (0, IK.Z)();
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6126` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6101) · [Before (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6126)

```diff
-                       Vt: bb
+                       ap: tt
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6144` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6119) · [Before (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144)

```diff
-                   detail: `${Mb}; ${bb}`,
+                   detail: `${bt}; ${tt}`,
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6151` → after: `L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6126) · [Before (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6151)

```diff
-                 } : ((0, Ow.f)("/"), null)
+                 } : ((0, Vj.d)("/"), null)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6154` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6129) · [Before (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6154)

```diff
-                 Vt: gb
+                 ap: Dt
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6156` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6131) · [Before (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6156)

```diff
-               if (!(0, qM.q)(gb)) {
+               if (!(0, ub.n)(Dt)) {
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6158` → after: `L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6133) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6158)

```diff
-                 const bb = null !== (lb = null === gb || void 0 === gb ? void 0 : gb.backend) && void 0 !== lb ? lb : "none";
+                 const tt = null !== (Qt = null === Dt || void 0 === Dt ? void 0 : Dt.backend) && void 0 !== Qt ? Qt : "none";
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6169` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6169)

```diff
-                 }), null !== gb && (0, Up.N)(gb.backend)
+                 }), null !== Dt && (0, IK.X)(Dt.backend)
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6178` → after: `L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6153) · [Before (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6178)

```diff
-           Ub = wb.Vt
+           pt = jt.ap
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6156) · [Before (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6181)

```diff
-           const Mb = (0, qM.q)(bb) ? RI(bb, wb) : null;
+           const bt = (0, ub.n)(tt) ? SC(tt, jt) : null;
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6183` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6158) · [Before (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6183)

```diff
-           console.warn(`${RV} ${Mb.detail}: picking again in ${xI} ms`), await new Promise((bb => {
+           console.warn(`${SW} ${bt.detail}: picking again in ${YC} ms`), await new Promise((tt => {
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6186-L6187` → after: `L6161-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6161-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6161-L6162) · [Before (L6186-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6186-L6187)

```diff
-           const eb = await (0, Up.P)();
-           if (!(0, qM.q)(eb)) {
+           const dt = await (0, IK.Z)();
+           if (!(0, ub.n)(dt)) {
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6191-L6192` → after: `L6166-L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6166-L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6166-L6167) · [Before (L6191-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6191-L6192)

```diff
-               backend: null !== (Hb = null === eb || void 0 === eb ? void 0 : eb.backend) && void 0 !== Hb ? Hb : "none"
-             }), null !== eb && (0, Up.N)(eb.backend)
+               backend: null !== (qt = null === dt || void 0 === dt ? void 0 : dt.backend) && void 0 !== qt ? qt : "none"
+             }), null !== dt && (0, IK.X)(dt.backend)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6196` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6171) · [Before (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6196)

```diff
-         if ((0, Oe.setCrashBackend)((0, qM.q)(tb) ? "unsupported" : null !== (wb = null === tb || void 0 === tb ? void 0 : tb.backend) && void 0 !== wb ? wb : "none"), (0, qM.q)(tb)) return function(bb) {
+         if ((0, Vd.setCrashBackend)((0, ub.n)(It) ? "unsupported" : null !== (jt = null === It || void 0 === It ? void 0 : It.backend) && void 0 !== jt ? jt : "none"), (0, ub.n)(It)) return function(tt) {
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6203` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6178) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203)

```diff
-           if (Hb && (0, aw.u)()) return (0, Oe.reportNoBackendRetry)("reload", wb, Mb, eb), void DI(`${Mb}, again after ${xI} ms`);
+           if (qt && (0, gj.s)()) return (0, Vd.reportNoBackendRetry)("reload", jt, bt, dt), void MC(`${bt}, again after ${YC} ms`);
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6206` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6181) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6206)

```diff
-             afterReload: String(aw.F)
+             afterReload: String(gj.z)
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6209` → after: `L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6184) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6209)

```diff
-         if ((0, Ap.m)("render")) try {
+         if ((0, UK.p)("render")) try {
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6212` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6187) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6212)

```diff
-           } = await Promise.all([Mb.e(91), Mb.e(57)]).then((() => Mb(5573)));
+           } = await Promise.all([bt.e(91), bt.e(57)]).then((() => bt(5472)));
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6217` → after: `L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6192) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6217)

```diff
-         if ((0, Ap.m)("renderlite")) try {
+         if ((0, UK.p)("renderlite")) try {
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6220` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6195) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6220)

```diff
-           } = await Promise.all([Mb.e(307), Mb.e(58)]).then((() => Mb(54879)));
+           } = await Promise.all([bt.e(307), bt.e(58)]).then((() => bt(55038)));
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6200) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225)

```diff
-         if ((0, Ap.m)("renderprobe")) try {
+         if ((0, UK.p)("renderprobe")) try {
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6228)

```diff
-           } = await Mb.e(59).then((() => Mb(54887)));
+           } = await bt.e(59).then((() => bt(55041)));
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6233` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6208) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6233)

```diff
-         if ("webgl" === (null === tb || void 0 === tb ? void 0 : tb.backend) && tL && "address" !== aw.A.reason) {
+         if ("webgl" === (null === It || void 0 === It ? void 0 : It.backend) && IQ && "address" !== gj.u.reason) {
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6235` → after: `L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6210) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6235)

```diff
-           null !== bb && (0, uw.j)(bb)
+           null !== tt && (0, Ej.k)(tt)
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6237-L6242` → after: `L6212-L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6212-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6212-L6217) · [Before (L6237-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6237-L6242)

```diff
-         const Cb = null !== (eb = null === tb || void 0 === tb ? void 0 : tb.backend) && void 0 !== eb ? eb : null;
-         Wl.adapter = null !== (pb = null === tb || void 0 === tb ? void 0 : tb.adapter) && void 0 !== pb ? pb : null, Wl.boundAtMs = null, Wl.indirectHangs = null, Wl.restoresSkipped = null;
-         const Eb = !(0, qM.hb)();
-         null === tb || (0, qM.D)(tb.reason) || console.info(`${RV} drawing with ${tb.backend}: ${tb.reason}`);
-         const Fb = (0, Up.B)();
-         Db("previews"), tg(!0), (0, ib.D)((bb => {
+         const Tt = null !== (dt = null === It || void 0 === It ? void 0 : It.backend) && void 0 !== dt ? dt : null;
+         Ua.adapter = null !== (Kt = null === It || void 0 === It ? void 0 : It.adapter) && void 0 !== Kt ? Kt : null, Ua.boundAtMs = null, Ua.indirectHangs = null, Ua.restoresSkipped = null;
+         const nt = !(0, ub.T)();
+         null === It || (0, ub.y)(It.reason) || console.info(`${SW} drawing with ${It.backend}: ${It.reason}`);
+         const ot = (0, IK.I)();
+         Mt("previews"), ID(!0), (0, Et.w)((tt => {
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6246` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6221) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6246)

```diff
-               Sl = bb.rasterText, tl = bb.setTextLocalPlayer, bb.setTextLocalPlayer(null !== (wb = null === (Mb = Ul) || void 0 === Mb ? void 0 : Mb.info.playerDbId) && void 0 !== wb ? wb : null), Nl = bb.drainTextRerasters, vl = bb.loadTextIcons, bb.warmText((() => yl)), bb.text … [truncated]
+               xa = tt.rasterText, Ia = tt.setTextLocalPlayer, tt.setTextLocalPlayer(null !== (jt = null === (bt = pa) || void 0 === bt ? void 0 : bt.info.playerDbId) && void 0 !== jt ? jt : null), ha = tt.drainTextRerasters, Za = tt.loadTextIcons, tt.warmText((() => fa)), tt.text … [truncated]
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6256-L6257` → after: `L6231-L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6231-L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6231-L6232) · [Before (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6256-L6257)

```diff
-         })), (0, ib.s)(gg).catch((bb => {
-           console.warn(`${RV} the game code did not load: a join asks again`, bb)
+         })), (0, Et.p)(aD).catch((tt => {
+           console.warn(`${SW} the game code did not load: a join asks again`, tt)
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259)

```diff
-         const Bb = (0, Up.j)(tb);
+         const rt = (0, IK.n)(It);
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6261` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6236) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6261)

```diff
-         Bb.catch((() => {})), "loading" === (0, Jw.v)() && (Yb(), Db("load"));
+         rt.catch((() => {})), "loading" === (0, Uj.D)() && (ct(), Mt("load"));
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6264` → after: `L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6239) · [Before (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6264)

```diff
-             const wb = null !== bb && void 0 !== bb ? bb : document.createElement("canvas");
+             const jt = null !== tt && void 0 !== tt ? tt : document.createElement("canvas");
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6274` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6249) · [Before (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6274)

```diff
-                     null === (bb = dl) || void 0 === bb || bb.glContextLost(wb, Mb, null !== (eb = null !== (Hb = !1 === (null === (pb = eg) || void 0 === pb ? void 0 : pb.isStopped) ? eg.addDistanceInUse() : null) && void 0 !== Hb ? Hb : null === (Vb = hO()) || void 0 === Vb ? v … [truncated]
+                     null === (tt = ya) || void 0 === tt || tt.glContextLost(jt, bt, null !== (dt = null !== (qt = !1 === (null === (Kt = qD) || void 0 === Kt ? void 0 : Kt.isStopped) ? qD.addDistanceInUse() : null) && void 0 !== qt ? qt : null === (Wt = zJ()) || void 0 === Wt ? v … [truncated]
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6277` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6252) · [Before (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6277)

```diff
-               }(wb), (0, Xp.n)();
+               }(jt), (0, YK.g)();
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6279-L6280` → after: `L6254-L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6254-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6254-L6255) · [Before (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279-L6280)

```diff
-               eb = (0, FM.g)(Mb);
-             wb.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, zp.d)(wb, eb), (0, FM.c)(wb, Mb), wb.width = eb.bufferWidth, wb.height = eb.bufferHeight;
+               dt = (0, nb.i)(bt);
+             jt.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, BK.c)(jt, dt), (0, nb.b)(jt, bt), jt.width = dt.bufferWidth, jt.height = dt.bufferHeight;
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6264) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6289)

```diff
-             (0, Oe.showUnsupported)((0, jw.p)("fetch"), qp.e.fetch, `the previews did not load: ${String(Hb)}`)
+             (0, Vd.showUnsupported)((0, Nj.s)("fetch"), XK.d.fetch, `the previews did not load: ${String(qt)}`)
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6292` → after: `L6267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6267) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6292)

```diff
-         Yb(), Db("loading" === (0, Jw.v)() ? "load" : "build");
+         ct(), Mt("loading" === (0, Uj.D)() ? "load" : "build");
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6300` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6275) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6300)

```diff
-             (0, Oe.showUnsupported)((0, jw.p)("fetch"), qp.e.fetch, `the ${null!==Cb&&void 0!==Cb?Cb:"client"} build did not load: ${String(Hb)}`)
+             (0, Vd.showUnsupported)((0, Nj.s)("fetch"), XK.d.fetch, `the ${null!==Tt&&void 0!==Tt?Tt:"client"} build did not load: ${String(qt)}`)
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6303` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6278) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6303)

```diff
-         const hb = (0, Up.f)(),
+         const zt = (0, IK.i)(),
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6305-L6306` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6280-L6281) · [Before (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6305-L6306)

```diff
-           xb = !hb && "loading" === (0, Jw.v)();
-         Db("load"), await (0, tp.c)(mb, {
+           Yt = !zt && "loading" === (0, Uj.D)();
+         Mt("load"), await (0, TK.b)(Rt, {
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6308` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6283) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6308)

```diff
-         }), xb && !(0, Jw.H)() && await (0, tp.c)(mb, {
+         }), Yt && !(0, Uj.S)() && await (0, TK.b)(Rt, {
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6313-L6316` → after: `L6288-L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6288-L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6288-L6291) · [Before (L6313-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6313-L6316)

```diff
-         const rb = (0, Jw.q)();
-         if (!(0, Jw.H)() && ("compile" === rb || "instantiate" === rb) && (0, Jw.B)()) {
-           const bb = (0, Jw.h)();
-           console.warn(`${RV} the wasm client did not ${rb} here (${bb}): loading it again`);
+         const Ot = (0, Uj.s)();
+         if (!(0, Uj.S)() && ("compile" === Ot || "instantiate" === Ot) && (0, Uj.O)()) {
+           const tt = (0, Uj.l)();
+           console.warn(`${SW} the wasm client did not ${Ot} here (${tt}): loading it again`);
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6343-L6347` → after: `L6318-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6318-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6318-L6322) · [Before (L6343-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6343-L6347)

```diff
-             sleep: bb => (0, kw.c)(bb),
-             outOfMemory: () => (0, YM.e)((0, Jw.m)()),
-             retryable: Jw.B,
-             stepDownMemory: () => "instantiate" !== (0, Jw.q)() || !cI() || (0, ge.r)() ? "none" : "halve" === (0, ge.p)() ? "halved" : "spent",
-             retry: tp.g
+             sleep: tt => (0, Aj.b)(tt),
+             outOfMemory: () => (0, Hb.e)((0, Uj.p)()),
+             retryable: Uj.O,
+             stepDownMemory: () => "instantiate" !== (0, Uj.s)() || !HC() || (0, Dd.r)() ? "none" : "halve" === (0, Dd.q)() ? "halved" : "spent",
+             retry: TK.e
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6353` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6328) · [Before (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6353)

```diff
-           } = wb, Hb = eb ? bb : (0, Jw.h)();
+           } = jt, qt = dt ? tt : (0, Uj.l)();
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6365-L6370` → after: `L6340-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6340-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6340-L6345) · [Before (L6365-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6365-L6370)

```diff
-         if (!(0, Jw.H)()) {
-           (0, Jw.E)() && "compile" !== rb && "instantiate" !== rb && UM.j.setItem(DV, !0);
-           const bb = (0, Jw.q)();
-           if (Zb("instantiate" === bb || null === bb ? `instantiate_${cb((0,Jw.m)())}` : bb), "call" === bb) FO({
-             site: iM.z,
-             error: (0, Jw.m)(),
+         if (!(0, Uj.S)()) {
+           (0, Uj.P)() && "compile" !== Ot && "instantiate" !== Ot && Vb.j.setItem(MW, !0);
+           const tt = (0, Uj.s)();
+           if (st("instantiate" === tt || null === tt ? `instantiate_${Ht((0,Uj.p)())}` : tt), "call" === tt) oJ({
+             site: Xb.x,
+             error: (0, Uj.p)(),
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6374` → after: `L6349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6349) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6374)

```diff
-             const wb = null !== bb && void 0 !== bb ? bb : "instantiate",
+             const jt = null !== tt && void 0 !== tt ? tt : "instantiate",
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6376` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6351) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6376)

```diff
-                 (0, Oe.showUnsupported)((0, jw.p)(wb), qp.e[wb], (0, Jw.h)())
+                 (0, Vd.showUnsupported)((0, Nj.s)(jt), XK.d[jt], (0, Uj.l)())
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6378` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6353) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6378)

```diff
-               eb = "compile" === rb || "instantiate" === rb ? rb : bb;
+               dt = "compile" === Ot || "instantiate" === Ot ? Ot : tt;
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6380-L6384` → after: `L6355-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6355-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6355-L6359) · [Before (L6380-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6380-L6384)

```diff
-               const bb = jb || (0, YM.e)((0, Jw.m)());
-               if (tL && (bb && cI() ? !Kb && "spent" !== (0, ge.p)(Date.now(), !0) : (0, aw.u)())) {
-                 const wb = (0, Jw.h)();
-                 return (0, Oe.reportLoadReload)((0, jw.p)(eb), qp.e[eb], wb), DI(`the wasm client ${bb?"ran out of memory to":"did not"} ${eb} here (${wb})`), null
-               }(0, Oe.showUnsupported)(bb ? "memory" : (0, jw.p)(eb), qp.e[eb], (0, Jw.h)())
+               const tt = Nt || (0, Hb.e)((0, Uj.p)());
+               if (IQ && (tt && HC() ? !vt && "spent" !== (0, Dd.q)(Date.now(), !0) : (0, gj.s)())) {
+                 const jt = (0, Uj.l)();
+                 return (0, Vd.reportLoadReload)((0, Nj.s)(dt), XK.d[dt], jt), MC(`the wasm client ${tt?"ran out of memory to":"did not"} ${dt} here (${jt})`), null
+               }(0, Vd.showUnsupported)(tt ? "memory" : (0, Nj.s)(dt), XK.d[dt], (0, Uj.l)())
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6386` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6361) · [Before (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6386)

```diff
-               const bb = [mb.url().href, Gw.h.url().href];
+               const tt = [Rt.url().href, Pj.i.url().href];
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6389` → after: `L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6364) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6389)

```diff
-                 error: (0, Jw.h)(),
+                 error: (0, Uj.l)(),
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6397-L6398` → after: `L6372-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6372-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6372-L6373) · [Before (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6397-L6398)

```diff
-         }(0, Nw.I)(mb.url()) && (0, Oe.reportUnstreamedCoreLoad)();
-         const fb = (0, Jw.w)();
+         }(0, xj.Q)(Rt.url()) && (0, Vd.reportUnstreamedCoreLoad)();
+         const mt = (0, Uj.H)();
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6404` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6379) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6404)

```diff
-             wasm: fb.vO()
+             wasm: mt.uJ()
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6407-L6411` → after: `L6382-L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6382-L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6382-L6386) · [Before (L6407-L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6407-L6411)

```diff
-             vF: bb
-           } = mb.bindings, wb = bb.XHb();
-           if (wb !== RM.x) return Zb("core_other"), FO({
-             site: iM.c,
-             error: `core ABI ${wb}, page ABI ${RM.x}`,
+             Fn: tt
+           } = Rt.bindings, jt = tt.Gqt();
+           if (jt !== Ob.G) return st("core_other"), oJ({
+             site: Xb.b,
+             error: `core ABI ${jt}, page ABI ${Ob.G}`,
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6414` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6389) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6414)

```diff
-           const [Mb, eb] = (0, RM.xe)();
+           const [bt, dt] = (0, Ob.ze)();
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6417-L6418` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6392-L6393) · [Before (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6417-L6418)

```diff
-           return Zb(`core_${cb(Hb)}`), FO({
-             site: iM.c,
+           return st(`core_${Ht(qt)}`), oJ({
+             site: Xb.b,
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6424` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6399) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6424)

```diff
-         const Jb = new iM.h(Ab, Jw.t, {
+         const Gt = new Xb.f(et, Uj.x, {
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6431-L6432` → after: `L6406-L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6406-L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6406-L6407) · [Before (L6431-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6431-L6432)

```diff
-                   if (bb.site === iM.f && (0, qM.s)(bb.error)) return "frames_refused";
-                   return bb.site === cV && (0, qM.v)(bb.error) ? "start_failed" : null
+                   if (tt.site === Xb.d && (0, ub.o)(tt.error)) return "frames_refused";
+                   return tt.site === HW && (0, ub.p)(tt.error) ? "start_failed" : null
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6435-L6436` → after: `L6410-L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6410-L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6410-L6411) · [Before (L6435-L6436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6435-L6436)

```diff
-                 if (null !== (0, qM.db)(Hb, eb, (0, aM.d)(bb.error))) return (0, Oe.countRenderLost)(Hb, bb.error, Wl), !1;
-                 return pM.C.reloaded(null, !1), (0, Oe.reportRenderReload)("webgpu", "start_failed" === Hb ? 0 : 1, Mb, {
+                 if (null !== (0, ub.P)(qt, dt, (0, gb.b)(tt.error))) return (0, Vd.countRenderLost)(qt, tt.error, Ua), !1;
+                 return Kb.I.reloaded(null, !1), (0, Vd.reportRenderReload)("webgpu", "start_failed" === qt ? 0 : 1, bt, {
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6453-L6454` → after: `L6428-L6429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6428-L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6428-L6429) · [Before (L6453-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6453-L6454)

```diff
-               return wb === RM.I.RenderDeviceLost
-             })) && ((0, Up.v)(), (0, VM.c)(), lL.deviceLost(), "webgpu" === Cb && ((0, aM.f)(Jl), pM.C.lost())), null === (Mb = dl) || void 0 === Mb || Mb.coreErrors(bb);
+               return jt === Ob.R.RenderDeviceLost
+             })) && ((0, IK.E)(), (0, Wb.f)(), QQ.deviceLost(), "webgpu" === Tt && ((0, gb.c)(Ga), Kb.I.lost())), null === (bt = ya) || void 0 === bt || bt.coreErrors(tt);
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6458` → after: `L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6433) · [Before (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6458)

```diff
-                 return bb === RM.I.EnvUnknownSky ? (0, Oe.unknownSkyWords)(dw.c.get("skyBox")) : bb === RM.I.RenderDeviceLost ? (0, Oe.deviceLossWords)(wb, Wl.boundAtMs) : null === (Mb = Jl) || void 0 === Mb ? void 0 : Mb.xHb(bb, wb)
+                 return tt === Ob.R.EnvUnknownSky ? (0, Vd.unknownSkyWords)(Fj.e.get("skyBox")) : tt === Ob.R.RenderDeviceLost ? (0, Vd.deviceLossWords)(jt, Ua.boundAtMs) : null === (bt = Ga) || void 0 === bt ? void 0 : bt.xqt(tt, jt)
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6465` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6465)

```diff
-               return wb === RM.I.EnvUnknownSky
+               return jt === Ob.R.EnvUnknownSky
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6472-L6476` → after: `L6447-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6447-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447-L6451) · [Before (L6472-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6472-L6476)

```diff
-               const gb = wb === RM.Vc.WEBGPU,
-                 lb = eb === RM.Vc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 Lb = eb === RM.Vc.RESTORE_LOST,
-                 Ib = gb && (0, pM.o)(Wl.adapter, Mb, "lost" === lb, Lb),
-                 Ub = (0, aM.l)(Jl);
+               const Dt = jt === Ob.fd.WEBGPU,
+                 Qt = dt === Ob.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 Ct = dt === Ob.fd.RESTORE_LOST,
+                 Jt = Dt && (0, Kb.s)(Ua.adapter, bt, "lost" === Qt, Ct),
+                 pt = (0, gb.h)(Ga);
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6478` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6453) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6478)

```diff
-               const tb = gb ? (0, qM.db)(lb, Hb, Ub) : null;
+               const It = Dt ? (0, ub.P)(Qt, qt, pt) : null;
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6481-L6482` → after: `L6456-L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6456-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6456-L6457) · [Before (L6481-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6481-L6482)

```diff
-                 const wb = void 0 === Ub ? "" : ` (${Ub.message})`;
-                 return void bb.crash(Oe.RENDER_RELOAD_SITE, new Error(`${(0,Oe.renderReloadMessage)("webgpu",lb,Mb)} and ${tb}${wb}`))
+                 const jt = void 0 === pt ? "" : ` (${pt.message})`;
+                 return void tt.crash(Vd.RENDER_RELOAD_SITE, new Error(`${(0,Vd.renderReloadMessage)("webgpu",Qt,bt)} and ${It}${jt}`))
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6485` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6460) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6485)

```diff
-               "lost" === lb && (0, Up.v)();
+               "lost" === Qt && (0, IK.E)();
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6487` → after: `L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6462) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6487)

```diff
-                 if (OL.gaveUp(), !(0, aw.u)()) {
+                 if (VQ.gaveUp(), !(0, gj.s)()) {
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6489-L6490` → after: `L6464-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6464-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6464-L6465) · [Before (L6489-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6489-L6490)

```diff
-                   const wb = void 0 === Ub ? "" : ` (${Ub.message})`;
-                   return void bb.crash(Oe.RENDER_RELOAD_SITE, new Oe.GraphicsLostError(`${(0,Oe.renderReloadMessage)(Cb,lb,Mb)} and ${aw.f}${wb}`))
+                   const jt = void 0 === pt ? "" : ` (${pt.message})`;
+                   return void tt.crash(Vd.RENDER_RELOAD_SITE, new Vd.GraphicsLostError(`${(0,Vd.renderReloadMessage)(Tt,Qt,bt)} and ${gj.f}${jt}`))
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6492` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6467) · [Before (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6492)

```diff
-                 console.warn(`${RV} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${SW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6501-L6502` → after: `L6476-L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6476-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6476-L6477) · [Before (L6501-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6501-L6502)

```diff
-               }), (0, Up.q)();
-               const Eb = (0, Ob.g)();
+               }), (0, IK.t)();
+               const nt = (0, Vt.d)();
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6508` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6483) · [Before (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508)

```diff
-               const mb = (0, Ob.q)((() => {
+               const Rt = (0, Vt.m)((() => {
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6518` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6493) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6518)

```diff
-             bb.kind === RM.W.SkyImages ? null === (wb = Zg) || void 0 === wb || wb.onEvent(bb.payload) : bb.kind === RM.W.EnvLighting && (fg = 1 === bb.payload[0])
+             tt.kind === Ob.cb.SkyImages ? null === (jt = sD) || void 0 === jt || jt.onEvent(tt.payload) : tt.kind === Ob.cb.EnvLighting && (mD = 1 === tt.payload[0])
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6540` → after: `L6515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6515) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6540)

```diff
-                   !1 !== wb || bb.isStopped ? !0 === wb && console.info(`${RV} terrain textures handed over again after the renderer lost them`) : console.warn(`${RV} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== jt || tt.isStopped ? !0 === jt && console.info(`${SW} terrain textures handed over again after the renderer lost them`) : console.warn(`${SW} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6552` → after: `L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6527) · [Before (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6552)

```diff
-               if (bb.forEachNetOut(UO), lO(bb), (0, iM.P)(bb, {
+               if (tt.forEachNetOut(pJ), QJ(tt), (0, Xb.L)(tt, {
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6564` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6539) · [Before (L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6564)

```diff
-           Jb.setAntiCheatProbes(mV(Jw.t, bb.checks)), bb.watchHeld(zV.CoreFrame, (() => Jb.frame)), bb.watchHeld(zV.GlueFrame, (() => Ab.frame));
+           Gt.setAntiCheatProbes(RW(Uj.x, tt.checks)), tt.watchHeld(lW.CoreFrame, (() => Gt.frame)), tt.watchHeld(lW.GlueFrame, (() => et.frame));
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6568-L6570` → after: `L6543-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6543-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6543-L6545) · [Before (L6568-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6568-L6570)

```diff
-             Mb.sO(bb.sO());
-             const Hb = (0, YH._)((() => {
-               Mb.sO(bb.sO())
+             bt.BJ(tt.BJ());
+             const qt = (0, sq.$)((() => {
+               bt.BJ(tt.BJ())
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6572` → after: `L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6547) · [Before (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6572)

```diff
-             let pb = 6 * (0, YH.Q)() | 0;
+             let Kt = 6 * (0, sq.P)() | 0;
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6576` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6551) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6576)

```diff
-             (0, kp.i)(Vb);
+             (0, tW.k)(Wt);
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6581` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556) · [Before (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6581)

```diff
-             return (0, Tp.i)(gb), {
+             return (0, AK.j)(Dt), {
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6591` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6566) · [Before (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6591)

```diff
-                 (0, YH.$)(Hb), (0, kp.h)(Vb), (0, Tp.e)(gb)
+                 (0, sq.cb)(qt), (0, tW.h)(Wt), (0, AK.g)(Dt)
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6597` → after: `L6572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6572) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/wasmPlay.js#L6597)

```diff
-               eb = Jb.rings.input.writeRecord(RM.qb.AntiCheat, bb, wb, Mb, 0)
+               dt = Gt.rings.input.writeRecord(Ob.Db.AntiCheat, tt, jt, bt, 0)
```
