# Changed — Bundle Modifications Report (Part 222 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `222 / 235` (**357** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 221](part-221.md) · [Part 223 →](part-223.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1233 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2746` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2746) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2746)

```diff
-           FF.ctrlKey && IF.ctrlCombosAreGames() && !(0, AK.e)(FF.target) && FF.preventDefault()
+           ss.ctrlKey && qs.ctrlCombosAreGames() && !(0, gP.d)(ss.target) && ss.preventDefault()
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2748-L2749` → after: `L2748-L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2748-L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2748-L2749) · [Before (L2748-L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2748-L2749)

```diff
-         rF = (FF, KF, sF) => {
-           IF.inspect(FF, KF, !1), cF(XI.vb.KeyUp, KF, 0, 0, (0, yK.v)(sF, FF.timeStamp)), IF.keyReleased(KF)
+         zs = (ss, Ps, as) => {
+           qs.inspect(ss, Ps, !1), Ms(lq.Eb.KeyUp, Ps, 0, 0, (0, AP.t)(as, ss.timeStamp)), qs.keyReleased(Ps)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2759)

```diff
-             for (const [cF, IF] of QF) QF.delete(cF), kF(FF, cF, IF) || (GF.delete(cF), rF(FF, jK.j[cF], bs(FF)))
+             for (const [Ms, qs] of os) os.delete(Ms), ds(ss, Ms, qs) || (Xs.delete(Ms), zs(ss, VP.k[Ms], za(ss)))
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2769` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2769) · [Before (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2769)

```diff
-         tF = VF && (0, UK.g)(navigator.userAgent);
+         Zs = Gs && (0, CP.e)(navigator.userAgent);
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2774` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2774) · [Before (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2774)

```diff
-           uF(XI.vb.MouseMove, XI.Qb.Point, cF, IF, KF)
+           bs(lq.Eb.MouseMove, lq.bc.Point, Ms, qs, Ps)
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2779` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2779) · [Before (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2779)

```diff
-         MF && (MF = !1, IF.viewShown() && (0, iI.T)())
+         Es && (Es = !1, qs.viewShown() && (0, Fq.X)())
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2783-L2785` → after: `L2783-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2783-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2783-L2785) · [Before (L2783-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2783-L2785)

```diff
-       })), sF(window, "keydown", (FF => {
-         "Escape" === FF.key ? (0, iI.G)(!0) : FF.repeat || (0, AK.e)(FF.target) || (MF = !0, clearTimeout(eF), eF = window.setTimeout(DF, 0))
-       }), AF), sF(window, "keydown", (FF => {
+       })), as(window, "keydown", (ss => {
+         "Escape" === ss.key ? (0, Fq.L)(!0) : ss.repeat || (0, gP.d)(ss.target) || (Es = !0, clearTimeout(cs), cs = window.setTimeout(Ss, 0))
+       }), Ys), as(window, "keydown", (ss => {
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2787` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787)

```diff
-         const cF = jK.j[FF.code];
+         const Ms = VP.k[ss.code];
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2789-L2790` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2789-L2790) · [Before (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2789-L2790)

```diff
-         const KF = (0, AK.e)(FF.target);
-         KF || !IF.prevents(cF) && !Gs.has(FF.code) || FF.preventDefault(), FF.repeat || IF.inspect(FF, cF, !0), uF(XI.vb.KeyDown, cF, 0, 0, (0, yK.v)(bs(FF), FF.timeStamp)) && GF.set(FF.code, cF), KF || IF.keyPressed(cF)
+         const Ps = (0, gP.d)(ss.target);
+         Ps || !qs.prevents(Ms) && !oa.has(ss.code) || ss.preventDefault(), ss.repeat || qs.inspect(ss, Ms, !0), bs(lq.Eb.KeyDown, Ms, 0, 0, (0, AP.t)(za(ss), ss.timeStamp)) && Xs.set(ss.code, Ms), Ps || qs.keyPressed(Ms)
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2794-L2796` → after: `L2794-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2794-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2794-L2796) · [Before (L2794-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2794-L2796)

```diff
-       }), sF(window, "keyup", (FF => {
-         "Escape" === FF.key && (0, iI.G)(!1), oF(FF), GF.delete(FF.code), QF.delete(FF.code), zF(FF);
-         const cF = jK.j[FF.code];
+       }), as(window, "keyup", (ss => {
+         "Escape" === ss.key && (0, Fq.L)(!1), Fs(ss), Xs.delete(ss.code), os.delete(ss.code), Os(ss);
+         const Ms = VP.k[ss.code];
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2801-L2802` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2801-L2802) · [Before (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2801-L2802)

```diff
-       }), sF(window, "mousemove", (FF => {
-         "mouse" === RF && pF() ? fF(FF, FF.movementX, FF.movementY) : iF() ? (cs(FF.timeStamp, !0), uF(XI.vb.MouseMove, XI.Qb.Stamped, FF.movementX, FF.movementY, (0, yK.v)(0, FF.timeStamp))) : uF(XI.vb.MouseMove, 0, FF.movementX, FF.movementY, 0)
+       }), as(window, "mousemove", (ss => {
+         "mouse" === Us && Qs() ? Ws(ss, ss.movementX, ss.movementY) : gs() ? (Pa(ss.timeStamp, !0), bs(lq.Eb.MouseMove, lq.bc.Stamped, ss.movementX, ss.movementY, (0, AP.t)(0, ss.timeStamp))) : bs(lq.Eb.MouseMove, 0, ss.movementX, ss.movementY, 0)
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2809-L2810` → after: `L2809-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2809-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2809-L2810) · [Before (L2809-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2809-L2810)

```diff
-       sF(FF, "mousedown", (FF => {
-         if ((0, ZK.e)()) return;
+       as(ss, "mousedown", (ss => {
+         if ((0, uP.b)()) return;
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2813)

```diff
-         if (!iF() && (0, iI.R)() && (0, iI.g)() && (qF = !0, !aF)) return void(LF |= KF);
+         if (!gs() && (0, Fq.V)() && (0, Fq.g)() && (Is = !0, !ns)) return void(ps |= Ps);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2815-L2817` → after: `L2815-L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2815-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2815-L2817) · [Before (L2815-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2815-L2817)

```diff
-         const sF = FF.button <= 2 ? rs(FF) : void 0;
-         void 0 !== sF && (xF[FF.button] = sF, IF.inspect(FF, sF, !0)), pF() && fF(FF, 0, 0), cF(XI.vb.MouseDown, FF.button, FF.clientX, FF.clientY, (0, yK.v)(bs(FF), FF.timeStamp)), CF |= KF, void 0 !== sF && IF.keyPressed(sF)
-       }), AF), sF(window, "mouseup", (FF => {
+         const as = ss.button <= 2 ? da(ss) : void 0;
+         void 0 !== as && (Ks[ss.button] = as, qs.inspect(ss, as, !0)), Qs() && Ws(ss, 0, 0), Ms(lq.Eb.MouseDown, ss.button, ss.clientX, ss.clientY, (0, AP.t)(za(ss), ss.timeStamp)), Hs |= Ps, void 0 !== as && qs.keyPressed(as)
+       }), Ys), as(window, "mouseup", (ss => {
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2820-L2825` → after: `L2820-L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2820-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2820-L2825) · [Before (L2820-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2820-L2825)

```diff
-         const sF = 1 << FF.button,
-           AF = 0 !== (LF & ~CF & sF);
-         if (LF &= ~sF, CF &= ~sF, AF) return;
-         const uF = FF.button <= 2 ? null !== (KF = xF[FF.button]) && void 0 !== KF ? KF : rs(FF) : void 0;
-         void 0 !== uF && IF.inspect(FF, uF, !1), cF(XI.vb.MouseUp, FF.button, FF.clientX, FF.clientY, (0, yK.v)(bs(FF), FF.timeStamp)), void 0 !== uF && IF.keyReleased(uF)
-       }), AF), sF(FF, "contextmenu", (FF => {
+         const as = 1 << ss.button,
+           Ys = 0 !== (ps & ~Hs & as);
+         if (ps &= ~as, Hs &= ~as, Ys) return;
+         const bs = ss.button <= 2 ? null !== (Ps = Ks[ss.button]) && void 0 !== Ps ? Ps : da(ss) : void 0;
+         void 0 !== bs && qs.inspect(ss, bs, !1), Ms(lq.Eb.MouseUp, ss.button, ss.clientX, ss.clientY, (0, AP.t)(za(ss), ss.timeStamp)), void 0 !== bs && qs.keyReleased(bs)
+       }), Ys), as(ss, "contextmenu", (ss => {
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2831` → after: `L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2831) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2831)

```diff
-         (iF() || (0, iI.p)() && (0, OK.v)()) && (FF.ctrlKey || bF && !document.fullscreenElement) && FF.preventDefault()
+         (gs() || (0, Fq.o)() && (0, yP.B)()) && (ss.ctrlKey || vs && !document.fullscreenElement) && ss.preventDefault()
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2833-L2834` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2833-L2834) · [Before (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2833-L2834)

```diff
-       sF(FF, "wheel", (FF => {
-         PF(FF), zF(FF), uF(XI.vb.Wheel, FF.deltaMode, FF.deltaX, FF.deltaY, 0)
+       as(ss, "wheel", (ss => {
+         ks(ss), Os(ss), bs(lq.Eb.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2846) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2846)

```diff
-       dF((0, iI.p)()), KF.push((0, iI.w)(dF)), KF.push((() => {
+       Ls((0, Fq.o)()), Ps.push((0, Fq.z)(Ls)), Ps.push((() => {
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2860-L2862` → after: `L2860-L2862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2860-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2860-L2862) · [Before (L2860-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2860-L2862)

```diff
-           cs(IF.timeStamp, FF === XI.vb.TouchMove);
-           const KF = (0, yK.v)(bs(IF), IF.timeStamp);
-           FF !== XI.vb.TouchStart && FF !== XI.vb.TouchMove || ((FF, IF) => {
+           Pa(qs.timeStamp, ss === lq.Eb.TouchMove);
+           const Ps = (0, AP.t)(za(qs), qs.timeStamp);
+           ss !== lq.Eb.TouchStart && ss !== lq.Eb.TouchMove || ((ss, qs) => {
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2865` → after: `L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2865) · [Before (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2865)

```diff
-               for (const sF of OF) {
+               for (const as of Rs) {
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2867-L2868` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2867-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2867-L2868) · [Before (L2867-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2867-L2868)

```diff
-                 for (let cF = 0; cF < KF.length && !FF; cF++) FF = HF(KF[cF].identifier) === sF;
-                 FF || (OF.delete(sF), cF(XI.vb.TouchCancel, sF, 0, 0, IF))
+                 for (let Ms = 0; Ms < Ps.length && !ss; Ms++) ss = fs(Ps[Ms].identifier) === as;
+                 ss || (Rs.delete(as), Ms(lq.Eb.TouchCancel, as, 0, 0, qs))
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2871-L2875` → after: `L2871-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2871-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871-L2875) · [Before (L2871-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871-L2875)

```diff
-           const sF = IF.changedTouches;
-           for (let cF = 0; cF < sF.length; cF++) {
-             const IF = sF[cF];
-             if (FF === XI.vb.TouchStart && lF(IF) && yF.add(IF.identifier), yF.has(IF.identifier)) {
-               FF !== XI.vb.TouchEnd && FF !== XI.vb.TouchCancel || yF.delete(IF.identifier);
+           const as = qs.changedTouches;
+           for (let Ms = 0; Ms < as.length; Ms++) {
+             const qs = as[Ms];
+             if (ss === lq.Eb.TouchStart && As(qs) && ls.add(qs.identifier), ls.has(qs.identifier)) {
+               ss !== lq.Eb.TouchEnd && ss !== lq.Eb.TouchCancel || ls.delete(qs.identifier);
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2880` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2880) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2880)

```diff
-             FF === XI.vb.TouchStart ? iF && OF.add(AF) : FF !== XI.vb.TouchMove && OF.delete(AF)
+             ss === lq.Eb.TouchStart ? gs && Rs.add(Ys) : ss !== lq.Eb.TouchMove && Rs.delete(Ys)
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2883-L2885` → after: `L2883-L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2883-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2883-L2885) · [Before (L2883-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2883-L2885)

```diff
-         hF = UF(XI.vb.TouchStart);
-       sF(FF, "touchstart", (FF => {
-         FF.preventDefault(), (0, ZK.e)() || (IF.touchStarting(), hF(FF))
+         Cs = ys(lq.Eb.TouchStart);
+       as(ss, "touchstart", (ss => {
+         ss.preventDefault(), (0, uP.b)() || (qs.touchStarting(), Cs(ss))
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2888` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2888) · [Before (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2888)

```diff
-       }), sF(FF, "touchmove", UF(XI.vb.TouchMove), AF), sF(FF, "touchend", UF(XI.vb.TouchEnd), AF), sF(FF, "touchcancel", UF(XI.vb.TouchCancel), AF);
+       }), as(ss, "touchmove", ys(lq.Eb.TouchMove), Ys), as(ss, "touchend", ys(lq.Eb.TouchEnd), Ys), as(ss, "touchcancel", ys(lq.Eb.TouchCancel), Ys);
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2891) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2891)

```diff
-           uF(FF, mF(cF.pointerId), cF.clientX - BF, cF.clientY - JF, (0, yK.v)(bs(cF), cF.timeStamp))
+           bs(ss, es(Ms.pointerId), Ms.clientX - is, Ms.clientY - Ds, (0, AP.t)(za(Ms), Ms.timeStamp))
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2893-L2896` → after: `L2893-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2893-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2893-L2896) · [Before (L2893-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2893-L2896)

```diff
-       sF(window, "pointerdown", (cF => {
-         RF = cF.pointerType, "mouse" === cF.pointerType && cF.target !== FF && IF.viewShown() && (0, iI.U)()
-       }), AF), sF(FF, "pointerdown", (FF => {
-         "pen" === FF.pointerType && 0 === FF.button && (0, iI.p)() && (0, OK.v)() && (FF.preventDefault(), (0, ZK.e)() || (XF.set(FF.pointerId, {
+       as(window, "pointerdown", (Ms => {
+         Us = Ms.pointerType, "mouse" === Ms.pointerType && Ms.target !== ss && qs.viewShown() && (0, Fq.Z)()
+       }), Ys), as(ss, "pointerdown", (ss => {
+         "pen" === ss.pointerType && 0 === ss.button && (0, Fq.o)() && (0, yP.B)() && (ss.preventDefault(), (0, uP.b)() || (Ts.set(ss.pointerId, {
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2900) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2900)

```diff
-         }), IF.touchStarting(), nF(XI.vb.TouchStart, FF)))
+         }), qs.touchStarting(), hs(lq.Eb.TouchStart, ss)))
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2903-L2904` → after: `L2903-L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903-L2904) · [Before (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903-L2904)

```diff
-       }), sF(window, "pointermove", (FF => {
-         RF = (FF => tF && "touch" === FF.pointerType && 0 === FF.buttons)(FF) ? "mouse" : FF.pointerType, XF.has(FF.pointerId) && nF(XI.vb.TouchMove, FF), "mouse" !== RF && pF() && fF(FF, 0, 0)
+       }), as(window, "pointermove", (ss => {
+         Us = (ss => Zs && "touch" === ss.pointerType && 0 === ss.buttons)(ss) ? "mouse" : ss.pointerType, Ts.has(ss.pointerId) && hs(lq.Eb.TouchMove, ss), "mouse" !== Us && Qs() && Ws(ss, 0, 0)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2909` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2909) · [Before (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2909)

```diff
-       sF(window, "pointerup", ZF(XI.vb.TouchEnd), AF), sF(window, "pointercancel", ZF(XI.vb.TouchCancel), AF);
+       as(window, "pointerup", Ns(lq.Eb.TouchEnd), Ys), as(window, "pointercancel", Ns(lq.Eb.TouchCancel), Ys);
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2918) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2918)

```diff
-           null !== FF && (NF = !0, cF(XI.vb.Resize, 0, FF.cssWidth, FF.cssHeight, (0, yK.m)(FF.renderScale))), SF(), IF.resized(), 0 === jF && (jF = requestAnimationFrame(wF))
+           null !== ss && (Vs = !0, Ms(lq.Eb.Resize, 0, ss.cssWidth, ss.cssHeight, (0, AP.m)(ss.renderScale))), ts(), qs.resized(), 0 === us && (us = requestAnimationFrame(ws))
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2920` → after: `L2920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2920) · [Before (L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2920)

```diff
-       sF(window, "resize", EF, AF), KF.push(IF.watchRenderScale(EF)), KF.push((() => {
+       as(window, "resize", rs, Ys), Ps.push(qs.watchRenderScale(rs)), Ps.push((() => {
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2922-L2923` → after: `L2922-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2922-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2922-L2923) · [Before (L2922-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2922-L2923)

```diff
-       })), sF(window, "focus", (FF => {
-         FF.isTrusted && (cF(XI.vb.Focus, 0, 0, 0, 0), IF.viewShown() && (0, iI.U)())
+       })), as(window, "focus", (ss => {
+         ss.isTrusted && (Ms(lq.Eb.Focus, 0, 0, 0, 0), qs.viewShown() && (0, Fq.Z)())
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2928` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2928) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2928)

```diff
-           (0, iI.G)(!1), LF = 0
+           (0, Fq.L)(!1), ps = 0
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2935` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2935) · [Before (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2935)

```diff
-       sF(window, "blur", (KF => {
+       as(window, "blur", (Ps => {
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2942) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2942)

```diff
-           for (const [IF, KF] of XF) cF(XI.vb.TouchCancel, mF(IF), KF.x, KF.y, (0, yK.v)(0, FF));
+           for (const [qs, Ps] of Ts) Ms(lq.Eb.TouchCancel, es(qs), Ps.x, Ps.y, (0, AP.t)(0, ss));
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2944` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2944) · [Before (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2944)

```diff
-         })(KF.timeStamp), cF(XI.vb.Blur, XI.q.KeepTouches, 0, 0, 0)), bF && KF.isTrusted && (clearTimeout(Fc), Fc = window.setTimeout((() => {
+         })(Ps.timeStamp), Ms(lq.Eb.Blur, lq.q.KeepTouches, 0, 0, 0)), vs && Ps.isTrusted && (clearTimeout(qM), qM = window.setTimeout((() => {
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2950` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2950) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2950)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, OK.v)() && IF.viewShown() && FF.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, yP.B)() && qs.viewShown() && ss.focus({
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2958-L2959` → after: `L2958-L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2958-L2959) · [Before (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2958-L2959)

```diff
-       })), sF(window, "mousedown", (cF => {
-         bF && cF.isTrusted && !document.hasFocus() && (0, OK.v)() && IF.viewShown() && (window.focus(), FF.focus({
+       })), as(window, "mousedown", (Ms => {
+         vs && Ms.isTrusted && !document.hasFocus() && (0, yP.B)() && qs.viewShown() && (window.focus(), ss.focus({
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2962-L2963` → after: `L2962-L2963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2962-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2962-L2963) · [Before (L2962-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2962-L2963)

```diff
-       }), AF), sF(document, "visibilitychange", (() => {
-         document.hidden ? (cF(XI.vb.Blur, 0, 0, 0, 0), WF()) : document.hasFocus() && cF(XI.vb.Focus, 0, 0, 0, 0)
+       }), Ys), as(document, "visibilitychange", (() => {
+         document.hidden ? (Ms(lq.Eb.Blur, 0, 0, 0, 0), sM()) : document.hasFocus() && Ms(lq.Eb.Focus, 0, 0, 0, 0)
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2966-L2967` → after: `L2966-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2966-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2966-L2967) · [Before (L2966-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2966-L2967)

```diff
-       }), KF.push((0, ZK.k)((() => {
-         gF(), cF(XI.vb.Blur, XI.q.Release, 0, 0, 0), IF.keysReleased(), YF(), CF = 0, WF(), cF(XI.vb.Joystick, 0, 0, 0, 0), document.hasFocus() && cF(XI.vb.Focus, 0, 0, 0, 0)
+       }), Ps.push((0, uP.f)((() => {
+         ms(), Ms(lq.Eb.Blur, lq.q.Release, 0, 0, 0), qs.keysReleased(), Bs(), Hs = 0, sM(), Ms(lq.Eb.Joystick, 0, 0, 0, 0), document.hasFocus() && Ms(lq.Eb.Focus, 0, 0, 0, 0)
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2969` → after: `L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2969) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2969)

```diff
-       const cc = () => VF && !(0, iI.p)() ? XI.cc.Lockless : XI.cc.Released,
+       const PM = () => Gs && !(0, Fq.o)() ? lq.Dc.Lockless : lq.Dc.Released,
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2971` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2971) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2971)

```diff
-           iF() && (aF = !1, qF = !1), cF(XI.vb.PointerLock, iF() ? XI.cc.Locked : cc(), 0, 0, 0), (0, iI.O)(iF())
+           gs() && (ns = !1, Is = !1), Ms(lq.Eb.PointerLock, gs() ? lq.Dc.Locked : PM(), 0, 0, 0), (0, Fq.R)(gs())
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2973` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973) · [Before (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973)

```diff
-       return sF(document, "pointerlockchange", Ic, {
+       return as(document, "pointerlockchange", aM, {
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2975` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2975) · [Before (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2975)

```diff
-       }), sF(document, "pointerlockerror", (() => {
+       }), as(document, "pointerlockerror", (() => {
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2979-L2981` → after: `L2979-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2979-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2979-L2981) · [Before (L2979-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2979-L2981)

```diff
-       }), VF && KF.push((0, iI.w)((() => {
-         cF(XI.vb.PointerLock, cc(), 0, 0, 0)
-       }))), EF(), cF(document.hasFocus() ? XI.vb.Focus : XI.vb.Blur, 0, 0, 0, 0), Ic(), () => {
+       }), Gs && Ps.push((0, Fq.z)((() => {
+         Ms(lq.Eb.PointerLock, PM(), 0, 0, 0)
+       }))), rs(), Ms(document.hasFocus() ? lq.Eb.Focus : lq.Eb.Blur, 0, 0, 0, 0), aM(), () => {
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2985-L2989` → after: `L2985-L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2985-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2985-L2989) · [Before (L2985-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2985-L2989)

```diff
-     var Ss = IF(4960),
-       Vs = IF(36367),
-       ts = IF(36356),
-       Rs = IF(2272);
-     const ps = new Map(jK.e.map(((FF, cF) => [FF, cF]))),
+     var ta = qs(4972),
+       Ga = qs(36346),
+       Za = qs(36339),
+       Ua = qs(2355);
+     const Qa = new Map(VP.c.map(((ss, Ms) => [ss, Ms]))),
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2994` → after: `L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L2994) · [Before (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L2994)

```diff
-       return `${Rs.d}${FF}`
+       return `${Ua.b}${ss}`
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3001` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3001) · [Before (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3001)

```diff
-         const FF = "string" === typeof IF ? jK.j[IF] : void 0;
+         const ss = "string" === typeof qs ? VP.k[qs] : void 0;
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3009` → after: `L3009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3009) · [Before (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3009)

```diff
-         for (const [FF, cF] of Object.entries(jK.g)) this.keys.set(FF, cF);
+         for (const [ss, Ms] of Object.entries(VP.f)) this.keys.set(ss, Ms);
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3023-L3024` → after: `L3023-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023-L3024) · [Before (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023-L3024)

```diff
-           const sF = FF(es(IF)),
-             AF = Array.isArray(sF) ? Ls(sF) : jK.g[IF];
+           const as = ss(ca(qs)),
+             Ys = Array.isArray(as) ? pa(as) : VP.f[qs];
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3031-L3034` → after: `L3031-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3031-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3031-L3034) · [Before (L3031-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3031-L3034)

```diff
-           IF(XI.vb.Binding, 0, 0, 0, KF | XI.m.Clear << 8);
-           for (const AF of [...cF, ...null !== (sF = jK.h[FF]) && void 0 !== sF ? sF : []]) {
-             var sF;
-             IF(XI.vb.Binding, AF, 0, 0, KF | XI.m.Add << 8)
+           qs(lq.Eb.Binding, 0, 0, 0, Ps | lq.m.Clear << 8);
+           for (const Ys of [...Ms, ...null !== (as = VP.j[ss]) && void 0 !== as ? as : []]) {
+             var as;
+             qs(lq.Eb.Binding, Ys, 0, 0, Ps | lq.m.Add << 8)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3041-L3042` → after: `L3041-L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3041-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3041-L3042) · [Before (L3041-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3041-L3042)

```diff
-         for (const KF of jK.k)
-           for (const cF of null !== (FF = this.keys.get(jK.e[KF])) && void 0 !== FF ? FF : []) {
+         for (const Ps of VP.l)
+           for (const Ms of null !== (ss = this.keys.get(VP.c[Ps])) && void 0 !== ss ? ss : []) {
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3048` → after: `L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3048) · [Before (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3048)

```diff
-           for (const FF of null !== (cF = this.keys.get(KF)) && void 0 !== cF ? cF : []) {
+           for (const ss of null !== (Ms = this.keys.get(Ps)) && void 0 !== Ms ? Ms : []) {
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3052` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3052) · [Before (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3052)

```diff
-         for (const [KF, sF] of [
+         for (const [Ps, as] of [
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3057-L3058` → after: `L3057-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3057-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3057-L3058) · [Before (L3057-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3057-L3058)

```diff
-           for (const FF of sF)
-             for (const cF of null !== (IF = this.keys.get(FF)) && void 0 !== IF ? IF : []) {
+           for (const ss of as)
+             for (const Ms of null !== (qs = this.keys.get(ss)) && void 0 !== qs ? qs : []) {
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3065-L3066` → after: `L3065-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3065-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3065-L3066) · [Before (L3065-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3065-L3066)

```diff
-     var xs = IF(6519),
-       as = IF(39632);
+     var Ka = qs(6520),
+       na = qs(39567);
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3070` → after: `L3070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3070) · [Before (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3070)

```diff
-       return "inGame" === kc.c.get("gameState") && !(0, lK.o)()
+       return "inGame" === BM.d.get("gameState") && !(0, fP.s)()
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3078` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3078) · [Before (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3078)

```diff
-         return IF ? `${FF} ${IF}` : String(FF)
+         return qs ? `${ss} ${qs}` : String(ss)
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3084` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3084) · [Before (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3084)

```diff
-       FF === XI.ab.InputAction && KF === XI.rb && Xs.push(cF.getUint32(IF, !0))
+       ss === lq.ib.InputAction && Ps === lq.zb && Ta.push(Ms.getUint32(qs, !0))
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3086-L3087` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3086-L3087) · [Before (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3086-L3087)

```diff
-     var ls = IF(44196),
-       Hs = IF(39021);
+     var Aa = qs(44278),
+       fa = qs(38928);
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3090-L3093` → after: `L3090-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3090-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3090-L3093) · [Before (L3090-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3090-L3093)

```diff
-     var hs = IF(5438);
-     var ms = IF(39120),
-       ns = IF(44198),
-       Zs = IF(13);
+     var Ca = qs(5487);
+     var ea = qs(39032),
+       ha = qs(44284),
+       Na = qs(9);
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3096` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3096) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3096)

```diff
-       const IF = Zs.mb.encode(cF);
+       const qs = Na.qb.encode(Ms);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3098` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098)

```diff
-         let IF = cF >= 0 ? 2 * cF : 2 * -cF - 1;
+         let qs = Ms >= 0 ? 2 * Ms : 2 * -Ms - 1;
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3106` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3106) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3106)

```diff
-       const FF = ["length", 1, 0, 7, 6, 2, 212, "d", "h", 5, "s", "e", "resolv", "then", 3, "c", !1, void 0, 4, "a", "b", "postCo", "okies", 42, 28, 27, !0, 113, 179, 37, 141, 33554432, 67108864, 111, 136, 184, null, "Block ", "image "];
+       const ss = [0, "s", "length", 182, 2, "c", 1, 245, 7, "f", 4, 10, 135, 172, 70, 166, "resolv", "e", "then", 196, 128, 8, !1, "a", "postCo", "okies", void 0, !0, "d", 3, 75, 98, 216, 52, 227, 90, 1023, 195, 181, 65536, 237, 55296, 56320, 206, 6, 12, 63, 106, 192, 210, "Inval … [truncated]
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3109-L3116` → after: `L3109-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3109-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3109-L3122) · [Before (L3109-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3109-L3116)

```diff
-       const KF = (FF[2], Zs[FF[10]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         sF = (FF[2], Zs[FF[10]])("QkFCWUxPTg=="),
-         AF = (FF[2], Zs[FF[10]])("QW5kZXNpdGU="),
-         uF = (FF[2], Zs[FF[10]])("U21vb3RoIEdyYW5pdGU="),
-         iF = (FF[2], Zs[FF[10]])("RGlvcml0ZQ=="),
-         bF = async (KF, sF, AF, uF) => {
-           "qlfZd2" in cF && function(...cF) {
-             cF[FF[0]] = FF[2]
+       const Ps = (ss[0], Na[ss[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + ss[70]),
+         as = (ss[0], Na[ss[1]])("QkFCWUxPTg=="),
+         Ys = (ss[0], Na[ss[1]])("QW5kZXNpdGU="),
+         bs = (ss[0], Na[ss[1]])("U21vb3RoIEdyYW5pdGU="),
+         gs = (ss[0], Na[ss[1]])("RGlvcml0ZQ=="),
+         vs = async (Ps, as, Ys, bs) => {
+           "kf_nnj" in Ms && function(...Ms) {
+             zs(Ms[ss[2]] = ss[0], Ms[-ss[15]] = function(...Ms) {
+               if (zs(Ms[ss[2]] = ss[6], Ms[-ss[3]] = Ms[ss[0]].length), Ms[-ss[3]] < ss[4]) return ss[0];
+               if (zs(Ms[ss[4]] = Math.max(...Ms[ss[0]]), Ms[ss[5]] = Math.min(...Ms[ss[0]])), Ms[ss[4]] === Ms[ss[5]]) return ss[0];
+               for (zs(Ms[ss[10]] = Array(Ms[-ss[3]] - ss[6]).fill(Number.MAX_SAFE_INTEGER), Ms[ss[11]] = Array(Ms[-ss[3]] - ss[6]).fill(Number.MIN_SAFE_INTEGER), Ms[ss[9]] = Math.ceil((Ms[ss[4]] - Ms[ss[5]]) / (Ms[-ss[3]] - ss[6])), Ms[ss[8]] = ss[0]), Ms[ss[7]] = ss[0]; Ms[ss[7] … [truncated]
+               for (zs(Ms[ss[13]] = Number.MIN_SAFE_INTEGER, Ms[-ss[14]] = Ms[ss[5]]), Ms[ss[12]] = ss[0]; Ms[ss[12]] < Ms[-ss[3]] - ss[6]; Ms[ss[12]]++) Ms[ss[10]][Ms[ss[12]]] === Number.MAX_SAFE_INTEGER && Ms[ss[11]][Ms[ss[12]]] === Number.MIN_SAFE_INTEGER || zs(Ms[ss[13]] = Mat … [truncated]
+               return Ms[ss[13]] = Math.max(Ms[ss[13]], Ms[ss[4]] - Ms[-ss[14]]), Ms[ss[13]]
+             }, console.log(Ms[-ss[15]]))
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3122-L3131` → after: `L3128-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3128-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3128-L3155) · [Before (L3122-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3122-L3131)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + FF[11]]: oF
-           }] = await Promise.all([Promise[FF[12] + FF[11]]()[FF[13]]((() => IF(1400))), Promise[FF[12] + FF[11]]()[FF[13]](((...KF) => (KF[FF[0]] = FF[2], "B6ECAh" in cF && function(...cF) {
-             rF(cF[FF[0]] = FF[2], cF[FF[20]] = function(...IF) {
-               return rF(IF[FF[0]] = FF[14], IF[FF[14]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[FF[14]])
-             }, cF[FF[15]] = function(...IF) {
-               return rF(IF[FF[0]] = FF[3], IF[FF[19]] = FF[16]), IF[FF[9]] >= IF[FF[5]].length ? FF[26] : IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] !== FF[17] ? IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] : (IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] && IF[F … [truncated]
-             }, console.log(cF[FF[20]]))
-           }(), IF(1322))))]), GF = iF.getHttpUrlFromWebSocketUrl(KF.endpoint), kF = KF[FF[21] + FF[22]] === FF[36] ? FF[17] : await KF[FF[21] + FF[22]]();
-           await oF("" + GF + sF, AF, {
-             ["retrie" + FF[10]]: uF
+             postJsonWithMetricsCookiesAndCustomResponse: Fs
+           }] = await Promise.all([Promise[ss[16] + ss[17]]()[ss[18]]((() => qs(1480))), Promise[ss[16] + ss[17]]()[ss[18]](((...Ps) => (Ps[ss[2]] = ss[0], "D_UAGE" in Ms && function(...Ms) {
+             zs(Ms[ss[2]] = ss[0], Ms[ss[23]] = function(qs) {
+               var Ps = [];
+               return (qs === ss[6] || qs >= ss[10]) && Ms[-ss[19]](Ps, [], qs, ss[0]), Ps
+             }, Ms[-ss[19]] = function(...qs) {
+               for (qs[ss[2]] = ss[10], qs[ss[10]] = qs[ss[29]]; qs[ss[10]] < qs[ss[4]]; qs[ss[10]]++) {
+                 if (qs[ss[6]].length !== qs[ss[10]]) return;
+                 for (qs[-ss[20]] = ss[0]; qs[-ss[20]] < qs[ss[4]]; qs[-ss[20]]++) Ms[ss[4]](qs[ss[6]], [qs[ss[10]], qs[-ss[20]]]) && (zs(qs[ss[6]].push([qs[ss[10]], qs[-ss[20]]]), Ms[-ss[19]](qs[ss[0]], qs[ss[6]], qs[ss[4]], qs[ss[10]] + ss[6])), qs[ss[6]].length === qs[ss[4]] && … [truncated]
+               }
+             }, Ms[-ss[21]] = function(Ms) {
+               var qs, Ps, as = [];
+               for (qs = Ms.length, Ps = ss[0]; Ps < qs; Ps++) {
+                 var Ys;
+                 for (as[Ps] = "", Ys = ss[0]; Ys < qs; Ys++) as[Ps] += Ms[Ps][ss[6]] === Ys ? "Q" : "."
+               }
+ ... (12 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3135-L3139` → after: `L3159-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3159-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3159-L3178) · [Before (L3135-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3135-L3139)

```diff
-         const sF = function(FF, cF, IF, KF) {
-           const sF = [];
-           Ns(sF, FF), Ns(sF, cF), Ns(sF, IF);
-           for (const AF of KF) sF.push(AF);
-           return sF
+         "xeBJeiU" in Ms && function(...Ms) {
+           zs(Ms[ss[2]] = ss[0], Ms[ss[28]] = function(...qs) {
+             return qs[ss[2]] = ss[4], Ms[ss[17]]({}, qs[ss[0]], qs[ss[6]])
+           }, Ms[ss[17]] = function(qs, Ps, as) {
+             var Ys, bs, gs, vs = {};
+             if (qs[Ps + as] !== ss[26]) return qs[Ps + as];
+             if (Ps === as) return ss[27];
+             for (Ys = ss[0]; Ys < Ps.length; Ys++) vs[Ps[Ys]] === ss[26] && (vs[Ps[Ys]] = ss[0]), vs[as[Ys]] === ss[26] && (vs[as[Ys]] = ss[0]), zs(vs[Ps[Ys]]++, vs[as[Ys]]--);
+             for (bs in vs)
+               if (vs[bs] !== ss[0]) return qs[Ps + as] = ss[22], ss[22];
+             for (gs = ss[6]; gs < Ps.length; gs++)
+               if (Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(ss[0], gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(gs)) || Ms[ss[17]](qs, Ps.substr(ss[0], gs), as.substr(as.length - gs)) && Ms[ss[17]](qs, Ps.substr(gs), as.substr(ss[0], as.length - gs))) return qs[Ps + as] = … [truncated]
+             return qs[Ps + as] = ss[22], ss[22]
+           }, console.log(Ms[ss[28]]))
+         }();
+         const as = function(ss, Ms, qs, Ps) {
+ ... (4 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3143` → after: `L3182-L3193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3182-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3182-L3193) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3143)

```diff
-             rF(cF[FF[0]] = FF[2], cF[FF[23]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", cF[FF[20]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", cF[FF[24]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199 … [truncated]
+             zs(Ms[ss[2]] = ss[0], Ms[ss[32]] = function(...qs) {
+               return qs[ss[2]] = ss[4], Ms[-ss[6]]({}, qs[ss[0]], qs[ss[6]])
+             }, Ms[-ss[6]] = function(...qs) {
+               if (zs(qs[ss[2]] = ss[29], qs[-ss[3]] = {}), qs[ss[0]][qs[ss[6]] + qs[ss[4]]] !== ss[26]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]];
+               if (qs[ss[6]] === qs[ss[4]]) return ss[27];
+               for (qs[-ss[30]] = ss[0]; qs[-ss[30]] < qs[ss[6]].length; qs[-ss[30]]++) qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[6]][qs[-ss[30]]]] = ss[0]), qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] === ss[26] && (qs[-ss[3]][qs[ss[4]][qs[-ss[30]]]] = ss[0]), zs( … [truncated]
+               for (qs[ss[5]] in qs[-ss[3]])
+                 if (qs[-ss[3]][qs[ss[5]]] !== ss[0]) return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22];
+               for (qs[-ss[31]] = ss[6]; qs[-ss[31]] < qs[ss[6]].length; qs[-ss[31]]++)
+                 if (Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].substr(ss[0], qs[-ss[31]])) && Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(qs[-ss[31]]), qs[ss[4]].substr(qs[-ss[31]])) || Ms[-ss[6]](qs[ss[0]], qs[ss[6]].substr(ss[0], qs[-ss[31]]), qs[ss[4]].su … [truncated]
+               return qs[ss[0]][qs[ss[6]] + qs[ss[4]]] = ss[22], ss[22]
+             }, console.log(Ms[ss[32]]))
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3145-L3148` → after: `L3195-L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3195-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3195-L3198) · [Before (L3145-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3145-L3148)

```diff
-           "C_3LZm" in cF && AF(), await bF(IF, "/persisted/keep-alive", {
-             type: "zG",
-             data: sF
-           }, FF[14])
+           "y7yiJn" + ss[63] in Ms && Ys(), await vs(qs, "/persisted/keep-alive", {
+             type: "hz",
+             data: as
+           }, ss[29])
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3150-L3158` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3200) · [Before (L3150-L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3150-L3158)

```diff
-           function oF(...cF) {
-             rF(cF[FF[0]] = FF[2], cF[FF[19]] = function(...IF) {
-               return rF(IF[FF[0]] = FF[14], IF[-FF[25]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[FF[1]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[-FF[25]])
-             }, cF[FF[1]] = function(IF, KF, sF, AF, uF, iF, bF) {
-               var oF = FF[16];
-               return iF >= sF.length ? FF[26] : bF["" + AF + uF + iF] !== FF[17] ? bF["" + AF + uF + iF] : (sF[iF] === IF[AF] && sF[iF] === KF[uF] ? oF = cF[FF[1]](IF, KF, sF, AF + FF[1], uF, iF + FF[1], bF) || cF[FF[1]](IF, KF, sF, AF, uF + FF[1], iF + FF[1], bF) : sF[iF] === IF … [truncated]
-             }, console.log(cF[FF[19]]))
-           }
-           "EMlFaI" in cF && oF(), console.warn(uF)
+           console.warn(gs)
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3161-L3167` → after: `L3203-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3203-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3203-L3261) · [Before (L3161-L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3161-L3167)

```diff
-       const oF = (...IF) => (IF[FF[0]] = FF[5], "GliTe7m" in cF && function(...cF) {
-         rF(cF[FF[0]] = FF[2], cF[-FF[28]] = function(...IF) {
-           return rF(IF[FF[0]] = FF[14], IF[FF[19]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[FF[19]])
-         }, cF[-FF[27]] = function(...IF) {
-           return rF(IF[FF[0]] = FF[3], IF[FF[19]] = FF[16]), IF[FF[9]] >= IF[FF[5]].length ? FF[26] : IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] !== FF[17] ? IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] : (IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] && IF[FF[5] … [truncated]
-         }, console.log(cF[-FF[28]]))
-       }(), Object.getOwnPropertyDescriptor(IF[FF[2]], IF[FF[1]]));
+       const Fs = (qs, Ps) => ("Rfs0y5T" in Ms && function() {
+         ! function(...Ms) {
+           function qs(...Ms) {
+             for (zs(Ms[ss[2]] = ss[6], Ms[ss[6]] = [], Ms[ss[4]] = ss[0], Ms[-ss[33]] = Ms[ss[0]].length, Ms[-ss[34]] = ss[26], Ms[ss[35]] = ss[26]); Ms[ss[4]] < Ms[-ss[33]];) zs(Ms[-ss[34]] = Ms[ss[0]].charCodeAt(Ms[ss[4]]++), Ms[-ss[34]] >= ss[41] && Ms[-ss[34]] <= 56319 && Ms[ … [truncated]
+             return Ms[ss[6]]
+           }
+ 
+           function Ps(...qs) {
+             for (zs(qs[ss[2]] = ss[6], qs[ss[23]] = qs[ss[0]].length, qs[ss[37]] = -ss[6], qs[-ss[38]] = ss[26], qs[ss[40]] = ""); ++qs[ss[37]] < qs[ss[23]];) qs[-ss[38]] = qs[ss[0]][qs[ss[37]]], qs[-ss[38]] > 65535 && zs(qs[-ss[38]] -= ss[39], qs[ss[40]] += Ms[ss[23]](qs[-ss[38] … [truncated]
+             return qs[ss[40]]
+           }
+ 
+           function as(...Ms) {
+             if (Ms[ss[2]] = ss[6], Ms[ss[0]] >= ss[41] && Ms[ss[0]] <= 57343) throw Error("Lone surrogate U+" + Ms[ss[0]].toString(16).toUpperCase() + " is not a scalar value")
+           }
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3173-L3175` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3267-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267-L3269) · [Before (L3173-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3173-L3175)

```diff
-         if (IF[FF[0]] = FF[2], "MaTjbj" in cF && function(...cF) {
-             cF[FF[0]] = FF[2]
-           }(), (FF[2], Zs.M)(), oF(navigator, KF) !== FF[17]) {
+         if (qs[ss[2]] = ss[0], "G8_Dpe1" in Ms && function(...Ms) {
+             Ms[ss[2]] = ss[0]
+           }(), (ss[0], Na[ss[63]])(), Fs(navigator, Ps) !== ss[26]) {
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3177-L3190` → after: `L3271-L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3271-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3271-L3274) · [Before (L3177-L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3177-L3190)

```diff
-             function IF(...cF) {
-               return cF[FF[0]] = FF[1], cF[FF[2]][FF[1]] * FF[32] + (cF[FF[2]][FF[2]] < FF[2] ? FF[31] | cF[FF[2]][FF[2]] : cF[FF[2]][FF[2]])
-             }
- 
-             function KF(...cF) {
-               switch (cF[FF[0]] = FF[1], ((cF[FF[2]] & FF[31]) !== FF[2]) * FF[1] + (cF[FF[2]] < FF[2]) * FF[5]) {
-                 case FF[2]:
-                   return [cF[FF[2]] % FF[31], Math.trunc(cF[FF[2]] / FF[32])];
-                 case FF[1]:
-                   return [cF[FF[2]] % FF[31] - FF[31], Math.trunc(cF[FF[2]] / FF[32]) + FF[1]];
-                 case FF[5]:
-                   return [((cF[FF[2]] + FF[31]) % FF[31] + FF[31]) % FF[31], Math.round(cF[FF[2]] / FF[32])];
-                 case FF[14]:
-                   return [cF[FF[2]] % FF[31], Math.trunc(cF[FF[2]] / FF[32])]
+             zs(Ms[ss[2]] = ss[0], Ms[-ss[67]] = function(...Ms) {
+               for (zs(Ms[ss[2]] = ss[6], Ms[ss[23]] = ss[0], Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[0], Ms[ss[66]] = ss[0], Ms[ss[44]] = Ms[ss[0]].length), Ms[-ss[6]] = ss[0]; Ms[-ss[6]] < Ms[ss[44]]; Ms[-ss[6]]++) {
+                 for (zs(Ms[ss[4]] = {}, Ms[ss[64]] = ss[0], Ms[ss[65]] = ss[6]), Ms[ss[21]] = Ms[-ss[6]] + ss[6]; Ms[ss[21]] < Ms[ss[44]]; Ms[ss[21]]++) Ms[ss[0]][Ms[-ss[6]]].x !== Ms[ss[0]][Ms[ss[21]]].x || Ms[ss[0]][Ms[-ss[6]]].y !== Ms[ss[0]][Ms[ss[21]]].y ? (Ms[ss[0]][Ms[-ss[ … [truncated]
+                 zs(Ms[ss[64]] += Ms[ss[65]], Ms[ss[23]] = Math.max(Ms[ss[23]], Ms[ss[64]]))
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3192-L3193` → after: `L3276-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3276-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3276-L3277) · [Before (L3192-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3192-L3193)

```diff
-             }
-             cF[FF[0]] = FF[2], rF(cF[FF[20]] = IF([FF[5], FF[18]]), cF[FF[33]] = IF([FF[1], FF[5]]), cF[FF[7]] = cF[FF[20]] + cF[FF[33]], cF[FF[34]] = cF[FF[7]] - cF[FF[33]], cF[-FF[35]] = cF[FF[34]] * FF[5], cF[FF[9]] = cF[-FF[35]] / FF[5], console.log(KF(cF[FF[7]])), console.lo … [truncated]
+               return Ms[ss[23]]
+             }, console.log(Ms[-ss[67]]))
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3195` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3279) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3195)

```diff
-           return "JHCqDm5" in cF && bF(), AF
+           return "eRKHRrg" in Ms && vs(), Ys
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3197` → after: `L3281-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3281-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3281-L3294) · [Before (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3197)

```diff
-         return oF(window, sF) === FF[17] ? uF : iF
+         if (Fs(window, as) === ss[26]) {
+           function Xs(...Ms) {
+             zs(Ms[ss[2]] = ss[0], Ms[ss[23]] = function(...qs) {
+               return zs(qs[ss[2]] = ss[4], qs[-ss[68]] = [], qs[ss[29]] = qs[ss[0]].length, qs[ss[0]].sort(((ss, Ms) => ss - Ms)), Ms[ss[55]](qs[-ss[68]], [], ss[0], qs[ss[29]], qs[ss[0]], qs[ss[6]])), qs[-ss[68]]
+             }, Ms[ss[55]] = function(...qs) {
+               if (zs(qs[ss[2]] = ss[44], qs[ss[44]] = ss[62]), !(qs[ss[66]] < ss[0])) {
+                 if (qs[ss[66]] === ss[0]) return qs[ss[0]].push(qs[ss[6]]);
+                 for (qs[ss[69]] = qs[ss[4]]; qs[ss[69]] < qs[ss[29]] && !(qs[ss[10]][qs[ss[69]]] > qs[ss[66]]); qs[ss[69]]++) qs[ss[69]] > qs[ss[4]] && qs[ss[10]][qs[ss[69]]] === qs[ss[10]][qs[ss[69]] - ss[6]] || zs(qs[ss[44]] = Array.from(qs[ss[6]]), qs[ss[44]].push(qs[ss[10]][q … [truncated]
+               }
+             }, console.log(Ms[ss[23]]))
+           }
+           return "cp3pajK" in Ms && Xs(), bs
+         }
+         return gs
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3201` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3317) · [Before (L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3201)

```diff
-             cF[FF[0]] = FF[2];
+             Ms[ss[2]] = ss[0];
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3207` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323) · [Before (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3207)

```diff
-                 version: sF
+                 version: as
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3217-L3229` → after: `L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3333) · [Before (L3217-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3217-L3229)

```diff
-           "o7j2bF" in cF && sF();
-           const AF = Es(),
-             {
-               retryTransientHttpFailures: iF
-             } = await Promise[FF[12] + FF[11]]()[FF[13]]((() => IF(2063)));
-           await iF(FF[37] + FF[38] + "post", (() => bF(KF, "/images/" + AF + ".png", {
-             block: AF
-           }, FF[2])), 8e3)
-         } catch (uF) {
-           function rF(...cF) {
-             cF[FF[0]] = FF[2]
-           }
-           "mrbITh" in cF && rF(), console.error(FF[37] + FF[38] + "post failed:", uF)
+           "ZDSZhiD" in Ms && Fs(), console.error(ss[76] + ss[77] + "post failed:", bs)
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3233-L3234` → after: `L3337-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3337-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337-L3338) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3233-L3234)

```diff
-     var Ws = IF(44148);
-     const vs = 1e3 * Ws.c.seatReservationSeconds - 3e3;
+     var ja = qs(44228);
+     const ma = 1e3 * ja.b.seatReservationSeconds - 3e3;
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3237` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3341) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3237)

```diff
-         var cF, IF, KF, sF;
+         var Ms, qs, Ps, as;
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3239-L3241` → after: `L3343-L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3343-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343-L3345) · [Before (L3239-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3239-L3241)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const uF = null !== (sF = AF.fetch) && void 0 !== sF ? sF : fetch;
-         this.seat = (0, kK.f)(FF.endpoint, FF.roomName, FF.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const bs = null !== (as = Ys.fetch) && void 0 !== as ? as : fetch;
+         this.seat = (0, BP.g)(ss.endpoint, ss.roomName, ss.joinOptions, {
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3262` → after: `L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3366) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3262)

```diff
-         (0, Ec.y)(FF);
+         (0, jM.r)(ss);
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3265` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3369) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265)

```diff
-             this.abort((0, Ec.g)(FF))
+             this.abort((0, jM.f)(ss))
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3273-L3274` → after: `L3377-L3378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3377-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3377-L3378) · [Before (L3273-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3273-L3274)

```diff
-         } catch (sF) {
-           if ((0, Ec.y)(FF), !cF) throw sF;
+         } catch (as) {
+           if ((0, jM.r)(ss), !Ms) throw as;
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3279` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3383) · [Before (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3279)

```diff
-         if ((0, Ec.y)(FF), !(this.ageMs() > vs)) return this.use = "taken", KF;
+         if ((0, jM.r)(ss), !(this.ageMs() > ma)) return this.use = "taken", Ps;
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3286-L3288` → after: `L3390-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3390-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390-L3392) · [Before (L3286-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3286-L3288)

```diff
-           const sF = this.holdLeftMs();
-           if (!(IF instanceof cc.q) || IF.code !== KF.c.duplicateLobbyNameError.code || 0 === sF) throw IF;
-           return await this.sleep(sF + 500, cF), FF()
+           const as = this.holdLeftMs();
+           if (!(qs instanceof PM.m) || qs.code !== Ps.b.duplicateLobbyNameError.code || 0 === as) throw qs;
+           return await this.sleep(as + 500, Ms), ss()
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3299` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3403) · [Before (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3299)

```diff
-           Tm: Math.round(this.ageMs())
+           bC: Math.round(this.ageMs())
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3308` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3412) · [Before (L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3308)

```diff
-         const cF = null !== (FF = this.answeredAt) && void 0 !== FF ? FF : {
+         const Ms = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3313` → after: `L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3417) · [Before (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3313)

```diff
-         return Math.max(0, 1e3 * Ws.c.seatReservationSeconds - IF)
+         return Math.max(0, 1e3 * ja.b.seatReservationSeconds - qs)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3319` → after: `L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3423) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3319)

```diff
-         (0, Ec.n)(this.follow.controller, FF)
+         (0, jM.i)(this.follow.controller, ss)
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3322` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3426) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3322)

```diff
-     var cA = IF(44204);
+     var MY = qs(44289);
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3350-L3352` → after: `L3454-L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3454-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454-L3456) · [Before (L3350-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3350-L3352)

```diff
-         if (FF === XI.Rd.Retire) return void(KF && !KF.gone && (this.endWorker(cF), KF.started = !1, this.giveUp(cF, "had its tables trap twice", "every meshing worker's tables trapped twice")));
-         const sF = null === KF || void 0 === KF ? void 0 : KF.worker;
-         if (!sF || !KF.started) return;
+         if (ss === lq.pe.Retire) return void(Ps && !Ps.gone && (this.endWorker(Ms), Ps.started = !1, this.giveUp(Ms, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         const as = null === Ps || void 0 === Ps ? void 0 : Ps.worker;
+         if (!as || !Ps.started) return;
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3355` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459) · [Before (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3355)

```diff
-         FF === XI.Rd.Mesh && KF.heapRetries > 0 && (KF.heapRetries--, uF = this.pooled(AF, !0)), uF ??= this.buffer(AF), new Uint8Array(uF, 0, AF).set(IF), sF.postMessage({
+         ss === lq.pe.Mesh && Ps.heapRetries > 0 && (Ps.heapRetries--, bs = this.pooled(Ys, !0)), bs ??= this.buffer(Ys), new Uint8Array(bs, 0, Ys).set(qs), as.postMessage({
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3400` → after: `L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3504) · [Before (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3400)

```diff
-         let sF;
+         let as;
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3403` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3507) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3403)

```diff
-           sF = KF.create()
+           as = Ps.create()
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3405` → after: `L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3509) · [Before (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3405)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${FF} did not start`, AF), void this.start(FF)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Ys), void this.start(ss)
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3407` → after: `L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511) · [Before (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3407)

```diff
-         cF.worker = sF, sF.onmessage = IF => {
+         Ms.worker = as, as.onmessage = qs => {
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3411-L3415` → after: `L3515-L3519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3515-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3515-L3519) · [Before (L3411-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3411-L3415)

```diff
-           cF.worker === sF && this.onReply(FF, KF)
-         }, sF.onmessageerror = () => {
-           cF.worker === sF && this.lose(FF, "a reply could not be read")
-         }, sF.onerror = IF => {
-           IF.preventDefault(), cF.worker === sF && this.lose(FF, IF.message || "its script failed")
+           Ms.worker === as && this.onReply(ss, Ps)
+         }, as.onmessageerror = () => {
+           Ms.worker === as && this.lose(ss, "a reply could not be read")
+         }, as.onerror = qs => {
+           qs.preventDefault(), Ms.worker === as && this.lose(ss, qs.message || "its script failed")
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3418` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3522) · [Before (L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3418)

```diff
-           sF.postMessage({
+           as.postMessage({
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3424` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3528) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3424)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${FF} could not be sent the module`, AF), sF.terminate(), cF.worker = null, void this.start(FF)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Ys), as.terminate(), Ms.worker = null, void this.start(ss)
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3426-L3427` → after: `L3530-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530-L3531) · [Before (L3426-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3426-L3427)

```diff
-         cF.watch = new cA.i(cA.c, (cF => {
-           this.lose(FF, (0, cA.l)(cF), (() => {
+         Ms.watch = new MY.i(MY.e, (Ms => {
+           this.lose(ss, (0, MY.j)(Ms), (() => {
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3436` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3540) · [Before (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436)

```diff
-             sA(IF), IF.started = !0, this.options.write(0, XI.Nd.WorkerStarted, 0, FF, 0, IA);
+             aY(qs), qs.started = !0, this.options.write(0, lq.le.WorkerStarted, 0, ss, 0, qY);
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3442-L3443` → after: `L3546-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3546-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3546-L3547) · [Before (L3442-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442-L3443)

```diff
-             var KF, sF;
-             null === (KF = (sF = this.options).onMemoryStats) || void 0 === KF || KF.call(sF, FF, cF.stats);
+             var Ps, as;
+             null === (Ps = (as = this.options).onMemoryStats) || void 0 === Ps || Ps.call(as, ss, Ms.stats);
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446` → after: `L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3550) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3446)

```diff
-             const KF = cF.status === XI.wb.Trapped;
+             const Ps = Ms.status === lq.Ib.Trapped;
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3449` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553) · [Before (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3449)

```diff
-               else if (IF.startsWithoutResult = 0, IF.trapsWithoutResult = 0, cF.status === XI.wb.Refused) {
+               else if (qs.startsWithoutResult = 0, qs.trapsWithoutResult = 0, Ms.status === lq.Ib.Refused) {
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3456` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3560) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456)

```diff
-                 this.countFailedJob(OI.e.test(IF), "light_refused_input", IF), this.logRefusal(FF, IF)
+                 this.countFailedJob(yq.b.test(qs), "light_refused_input", qs), this.logRefusal(ss, qs)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3458` → after: `L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562) · [Before (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3458)

```diff
-               cF.status === XI.wb.HeapRefused && (IF.heapRetries = Math.min(IF.heapRetries + 1, 4), this.logHeapRefusal(FF))
+               Ms.status === lq.Ib.HeapRefused && (qs.heapRetries = Math.min(qs.heapRetries + 1, 4), this.logHeapRefusal(ss))
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3460` → after: `L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3564) · [Before (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3460)

```diff
-             if (this.options.write(cF.jobId, XI.Nd.JobResult, cF.status, FF, cF.workerUs, new Uint8Array(cF.bytes, 0, cF.len)), this.recycle(cF.bytes), cF.spare && this.recycle(cF.spare), !KF) break;
+             if (this.options.write(Ms.jobId, lq.le.JobResult, Ms.status, ss, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare), !Ps) break;
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3462` → after: `L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3566) · [Before (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462)

```diff
-               this.lose(FF, `the tables trapped its wasm: ${cF.trap}`);
+               this.lose(ss, `the tables trapped its wasm: ${Ms.trap}`);
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3466-L3467` → after: `L3570-L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3570-L3571) · [Before (L3466-L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3466-L3467)

```diff
-             const sF = IF.trapsWithoutResult > 6;
-             IF.gone ||= sF, this.lose(FF, `a job trapped its wasm: ${cF.trap}`), sF && this.giveUp(FF, `trapped ${IF.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             const as = qs.trapsWithoutResult > 6;
+             qs.gone ||= as, this.lose(ss, `a job trapped its wasm: ${Ms.trap}`), as && this.giveUp(ss, `trapped ${qs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3482-L3483` → after: `L3586-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586-L3587) · [Before (L3482-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3482-L3483)

```diff
-         const KF = (null !== (IF = this.refusals.get(cF)) && void 0 !== IF ? IF : 0) + 1;
-         this.refusals.set(cF, KF), (0, BK.x)(KF) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} refused a chunk (${KF} so far for this reason): ${cF}`)
+         const Ps = (null !== (qs = this.refusals.get(Ms)) && void 0 !== qs ? qs : 0) + 1;
+         this.refusals.set(Ms, Ps), (0, DP.x)(Ps) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${Ps} so far for this reason): ${Ms}`)
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3486` → after: `L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3590) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3486)

```diff
-         this.heapRefusals++, (0, BK.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, DP.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3493` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3597) · [Before (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3493)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${FF} ${cF}: giving up on it`), this.slots.every((FF => FF.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Ms}: giving up on it`), this.slots.every((ss => ss.gone))) {
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3501` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3501)

```diff
-               return `worker ${cF} ${null!==(IF=null===(KF=FF.goneFor)||void 0===KF?void 0:KF.why)&&void 0!==IF?IF:"went"}`
+               return `worker ${Ms} ${null!==(qs=null===(Ps=ss.goneFor)||void 0===Ps?void 0:Ps.why)&&void 0!==qs?qs:"went"}`
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3503` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3607) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3503)

```diff
-           this.options.fail(1 === FF.size ? IF : `no meshing worker is left (${cF.join(", ")})`)
+           this.options.fail(1 === ss.size ? qs : `no meshing worker is left (${Ms.join(", ")})`)
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3507` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3507)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${FF} was lost: ${cF}`), this.endWorker(FF), this.stopped || (IF ? IF() : this.options.onWorkerLost(cF), this.tellLost(FF), this.start(FF))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Ms}`), this.endWorker(ss), this.stopped || (qs ? qs() : this.options.onWorkerLost(Ms), this.tellLost(ss), this.start(ss))
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3511-L3512` → after: `L3615-L3616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3615-L3616) · [Before (L3511-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511-L3512)

```diff
-         const sF = this.slots[FF];
-         sA(sF), null === (cF = sF.worker) || void 0 === cF || cF.terminate(), sF.worker = null, sF.heapRetries = 0, null === (IF = (KF = this.options).onMemoryGone) || void 0 === IF || IF.call(KF, FF)
+         const as = this.slots[ss];
+         aY(as), null === (Ms = as.worker) || void 0 === Ms || Ms.terminate(), as.worker = null, as.heapRetries = 0, null === (qs = (Ps = this.options).onMemoryGone) || void 0 === qs || qs.call(Ps, ss)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3516` → after: `L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3620) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3516)

```diff
-         cF.started && (cF.started = !1, this.options.write(0, XI.Nd.WorkerLost, 0, FF, 0, IA))
+         Ms.started && (Ms.started = !1, this.options.write(0, lq.le.WorkerLost, 0, ss, 0, qY))
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3520` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624) · [Before (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3520)

```diff
-         return null !== (cF = this.pooled(FF)) && void 0 !== cF ? cF : new ArrayBuffer(Math.max(16384, FF))
+         return null !== (Ms = this.pooled(ss)) && void 0 !== Ms ? Ms : new ArrayBuffer(Math.max(16384, ss))
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3525-L3527` → after: `L3629-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3629-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3629-L3631) · [Before (L3525-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525-L3527)

```diff
-         for (let sF = 0; sF < this.pool.length; sF++) {
-           const KF = this.pool[sF].byteLength;
-           KF >= FF && (IF < 0 || (cF ? KF > this.pool[IF].byteLength : KF < this.pool[IF].byteLength)) && (IF = sF)
+         for (let as = 0; as < this.pool.length; as++) {
+           const Ps = this.pool[as].byteLength;
+           Ps >= ss && (qs < 0 || (Ms ? Ps > this.pool[qs].byteLength : Ps < this.pool[qs].byteLength)) && (qs = as)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3542-L3548` → after: `L3646-L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3646-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3646-L3652) · [Before (L3542-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3542-L3548)

```diff
-     var AA = IF(39012),
-       uA = IF(39037),
-       iA = IF(44206),
-       bA = IF(44208),
-       oA = (IF(39059), IF(38795)),
-       rA = IF(44213),
-       GA = IF(39157);
+     var YY = qs(38924),
+       bY = qs(38951),
+       gY = qs(44291),
+       vY = qs(44300),
+       FY = (qs(38974), qs(38728)),
+       zY = qs(44307),
+       XY = qs(39051);
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3666) · [Before (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-         } = (0, GA.u)(cF);
+         } = (0, XY.m)(Ms);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3575` → after: `L3679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3679) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3575)

```diff
-         this.session = FF, this.sources = cF, this.warn = IF, this.load = KF, this.nextPoll = 0, this.lY = !1, this.warned = new Set
+         this.session = ss, this.sources = Ms, this.warn = qs, this.load = Ps, this.nextPoll = 0, this.kB = !1, this.warned = new Set
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3586` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586)

```diff
-         this.lY = !0
+         this.kB = !0
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3589` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3693) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3589)

```diff
-         var IF, KF, sF, AF, uF;
+         var qs, Ps, as, Ys, bs;
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3592` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3696) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3592)

```diff
-           if (bF = await this.sources.blockImageUrl(FF), null === bF) throw new Error(`block image ${FF} has no URL`);
+           if (vs = await this.sources.blockImageUrl(ss), null === vs) throw new Error(`block image ${ss} has no URL`);
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3596-L3597` → after: `L3700-L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3700-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3700-L3701) · [Before (L3596-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3596-L3597)

```diff
-           const cF = null !== (oF = bF) && void 0 !== oF ? oF : `block image ${FF}`;
-           this.warned.has(cF) || (this.warned.add(cF), this.warn(`sun shadow plane texture ${cF} didn't load: its blocks cast no shadow`, rF))
+           const Ms = null !== (Fs = vs) && void 0 !== Fs ? Fs : `block image ${ss}`;
+           this.warned.has(Ms) || (this.warned.add(Ms), this.warn(`sun shadow plane texture ${Ms} didn't load: its blocks cast no shadow`, zs))
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599-L3610` → after: `L3703-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3703-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3703-L3714) · [Before (L3599-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599-L3610)

```diff
-         this.lY || this.session.setSunShadowTexture(FF, cF, null !== (IF = null === (KF = iF) || void 0 === KF ? void 0 : KF.width) && void 0 !== IF ? IF : 0, null !== (sF = null === (AF = iF) || void 0 === AF ? void 0 : AF.height) && void 0 !== sF ? sF : 0, null === (uF = iF) || … [truncated]
-       }
-     }
-     var zA = IF(38913),
-       BA = IF(39135),
-       JA = IF(44217),
-       SA = IF(44219),
-       VA = IF(39142),
-       tA = IF(39149),
-       RA = IF(36538),
-       pA = IF(36296),
-       fA = IF(44229);
+         this.kB || this.session.setSunShadowTexture(ss, Ms, null !== (qs = null === (Ps = gs) || void 0 === Ps ? void 0 : Ps.width) && void 0 !== qs ? qs : 0, null !== (as = null === (Ys = gs) || void 0 === Ys ? void 0 : Ys.height) && void 0 !== as ? as : 0, null === (bs = gs) || … [truncated]
+       }
+     }
+     var OY = qs(38846),
+       JY = qs(39039),
+       iY = qs(44311),
+       DY = qs(44315),
+       tY = qs(39046),
+       GY = qs(39049),
+       ZY = qs(36505),
+       UY = qs(36294),
+       QY = qs(44322);
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3613-L3615` → after: `L3717-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3717-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3717-L3719) · [Before (L3613-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3613-L3615)

```diff
-     const DA = new Set([...pA.d, "sceneDownload"]);
-     var LA = IF(38953),
-       CA = IF(44129);
+     const cY = new Set([...UY.c, "sceneDownload"]);
+     var SY = qs(38888),
+       pY = qs(44212);
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3622` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3726) · [Before (L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3622)

```diff
-         sF = null,
+         as = null,
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3626-L3627` → after: `L3730-L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3730-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3730-L3731) · [Before (L3626-L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3626-L3627)

```diff
-         sF = cF, FF.showScreen(cF.signal).then((FF => {
-           cF.signal.aborted || (sF === cF && (sF = null), KF ||= !FF, AF())
+         as = Ms, ss.showScreen(Ms.signal).then((ss => {
+           Ms.signal.aborted || (as === Ms && (as = null), Ps ||= !ss, Ys())
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3633` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3633)

```diff
-           null === sF && uF();
+           null === as && bs();
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3767) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663)

```diff
-           null === (FF = sF) || void 0 === FF || FF.abort(), sF = null
+           null === (ss = as) || void 0 === ss || ss.abort(), as = null
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3667` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667)

```diff
-     var PA = IF(44237);
+     var IY = qs(44326);
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3673` → after: `L3777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3777) · [Before (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3673)

```diff
-         aux: XI._b.AdStart | (FF ? XI._b.PreventMovement : 0),
+         aux: lq.sc.AdStart | (ss ? lq.sc.PreventMovement : 0),
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3677-L3679` → after: `L3781-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3781-L3783) · [Before (L3677-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3677-L3679)

```diff
-     var yA = IF(36267),
-       lA = IF(4569),
-       HA = IF(954);
+     var TY = qs(36265),
+       lY = qs(4592),
+       AY = qs(982);
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3683` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3683)

```diff
-     var mA = IF(44241);
+     var CY = qs(44335);
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3696-L3697` → after: `L3800-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3800-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3801) · [Before (L3696-L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3696-L3697)

```diff
-             var sF;
-             null === KF && FF || (null === (sF = cF) || void 0 === sF || sF(KF))
+             var as;
+             null === Ps && ss || (null === (as = Ms) || void 0 === as || as(Ps))
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3702` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3702)

```diff
-           own: FF.includes(pK.e),
+           own: ss.includes(WP.b),
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3713` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3817) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3713)

```diff
-         })), this.channel = (null !== (cF = FF.openChannel) && void 0 !== cF ? cF : pK.t)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (Ms = ss.openChannel) && void 0 !== Ms ? Ms : WP.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725-L3726` → after: `L3829-L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3829-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829-L3830) · [Before (L3725-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725-L3726)

```diff
-           })).catch((FF => (null !== cF && (0, pK.l)(cF), IF(FF), null)))
-         }((() => this.host.load(cF).then((FF => (FF.setGamePackConfirm(this.confirm), this.landed = FF, FF)))), cF ? this.host.store : null, this.host.MG), this.landRequest(this.requested), this.requested
+           })).catch((ss => (null !== Ms && (0, WP.r)(Ms), qs(ss), null)))
+         }((() => this.host.load(Ms).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Ms ? this.host.store : null, this.host.mz), this.landRequest(this.requested), this.requested
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3734` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3838) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734)

```diff
-           return null !== (FF = this.requested) && void 0 !== FF ? FF : null
+           return null !== (ss = this.requested) && void 0 !== ss ? ss : null
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3742-L3747` → after: `L3846-L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3846-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3846-L3851) · [Before (L3742-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3742-L3747)

```diff
-     var ZA = IF(38803),
-       jA = IF(39009),
-       NA = IF(5841),
-       wA = IF(39302),
-       EA = IF(40925);
-     const gA = yI.qb + 1,
+     var hY = qs(38738),
+       NY = qs(38922),
+       uY = qs(5866),
+       VY = qs(39210),
+       wY = qs(40986);
+     const rY = Aq.gb + 1,
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751)

```diff
-         this.log = FF, this.take = cF, this.nu = [], this.unshown = new Map, this.latest = new Map
+         this.log = ss, this.take = Ms, this.fb = [], this.unshown = new Map, this.latest = new Map
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3755-L3758` → after: `L3859-L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3859-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3859-L3862) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3755-L3758)

```diff
-         IF.length >= yI.nb && IF[0] > 0 && (0, NK.i)("remesh", `${IF[0]} core records lost to a full log`);
-         const KF = this.nu;
-         for (let sF = yI.nb; sF + yI.qb <= IF.length; sF += yI.qb) {
-           for (let FF = sF; FF < sF + yI.qb; FF++) KF.push(IF[FF]);
+         qs.length >= Aq.eb && qs[0] > 0 && (0, wP.k)("remesh", `${qs[0]} core records lost to a full log`);
+         const Ps = this.fb;
+         for (let as = Aq.eb; as + Aq.gb <= qs.length; as += Aq.gb) {
+           for (let ss = as; ss < as + Aq.gb; ss++) Ps.push(qs[ss]);
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3768-L3769` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3872-L3873) · [Before (L3768-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3768-L3769)

```diff
-         const KF = this.nu,
-           sF = (0, EA.g)(KF[FF + 1], KF[FF + 2], KF[FF + 3]),
+         const Ps = this.fb,
+           as = (0, wY.f)(Ps[ss + 1], Ps[ss + 2], Ps[ss + 3]),
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3875) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771)

```diff
-           uF = KF[FF + yI.qb];
+           bs = Ps[ss + Aq.gb];
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3773-L3774` → after: `L3877-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3877-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877-L3878) · [Before (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3773-L3774)

```diff
-           case yI.Sb.Edit:
-             this.log.edit(sF, uF);
+           case Aq.Cb.Edit:
+             this.log.edit(as, bs);
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3776-L3777` → after: `L3880-L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880-L3881) · [Before (L3776-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3776-L3777)

```diff
-           case yI.Sb.Sent:
-             this.latest.set(sF, AF), this.log.sent(sF, AF, KF[FF + 5], KF[FF + 6], KF[FF + 7], null !== (IF = this.unshown.get(sF)) && void 0 !== IF ? IF : EA.e, uF);
+           case Aq.Cb.Sent:
+             this.latest.set(as, Ys), this.log.sent(as, Ys, Ps[ss + 5], Ps[ss + 6], Ps[ss + 7], null !== (qs = this.unshown.get(as)) && void 0 !== qs ? qs : wY.c, bs);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3779` → after: `L3883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3883) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3779)

```diff
-           case yI.Sb.Done: {
+           case Aq.Cb.Done: {
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3781-L3782` → after: `L3885-L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3885-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885-L3886) · [Before (L3781-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3781-L3782)

```diff
-             const cF = this.unshown.get(sF);
-             void 0 === cF ? this.unshown.set(sF, [AF]) : cF.push(AF);
+             const Ms = this.unshown.get(as);
+             void 0 === Ms ? this.unshown.set(as, [Ys]) : Ms.push(Ys);
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3785-L3787` → after: `L3889-L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3889-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889-L3891) · [Before (L3785-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3785-L3787)

```diff
-           case yI.Sb.Failed: {
-             const FF = this.latest.get(sF);
-             void 0 !== FF && FF !== AF ? this.log.reassign(sF, AF, FF) : this.log.failed(AF), this.ended(sF, AF);
+           case Aq.Cb.Failed: {
+             const ss = this.latest.get(as);
+             void 0 !== ss && ss !== Ys ? this.log.reassign(as, Ys, ss) : this.log.failed(Ys), this.ended(as, Ys);
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3790-L3791` → after: `L3894-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3894-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3894-L3895) · [Before (L3790-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3790-L3791)

```diff
-           case yI.Sb.Shown:
-             this.log.applied(sF, AF, cF), this.ended(sF, AF);
+           case Aq.Cb.Shown:
+             this.log.applied(as, Ys, Ms), this.ended(as, Ys);
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3793-L3794` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898) · [Before (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793-L3794)

```diff
-           case yI.Sb.Replaced:
-             this.log.reassign(sF, AF, KF[FF + 5]), this.ended(sF, AF);
+           case Aq.Cb.Replaced:
+             this.log.reassign(as, Ys, Ps[ss + 5]), this.ended(as, Ys);
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3796-L3797` → after: `L3900-L3901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3900-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3900-L3901) · [Before (L3796-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3796-L3797)

```diff
-           case yI.Sb.Emptied:
-             this.log.emptied(sF, cF);
+           case Aq.Cb.Emptied:
+             this.log.emptied(as, Ms);
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904) · [Before (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${KF[FF]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${Ps[ss]}`)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3812-L3813` → after: `L3916-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3916-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916-L3917) · [Before (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3812-L3813)

```diff
-     var cu = IF(5039),
-       Iu = IF(42870);
+     var Mb = qs(5075),
+       qb = qs(42945);
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3819` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3923) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3819)

```diff
-         this.options = FF, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.nu = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.fb = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3822-L3823` → after: `L3926-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926-L3927) · [Before (L3822-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3822-L3823)

```diff
-         if (!(this.gone || null === this.worker && null === this.nu))
-           if (FF === XI.Rd.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.fb))
+           if (ss === lq.pe.WorldgenSeed) {
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3834` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3938) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3834)

```diff
-           } else if (FF === XI.Rd.Generate) {
+           } else if (ss === lq.pe.Generate) {
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3836-L3837` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3940-L3941) · [Before (L3836-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3836-L3837)

```diff
-           const FF = new DataView(cF.buffer, cF.byteOffset, XI.Hd),
-             KF = null !== (IF = this.pool.pop()) && void 0 !== IF ? IF : new ArrayBuffer(8192);
+           const ss = new DataView(Ms.buffer, Ms.byteOffset, lq.ge),
+             Ps = null !== (qs = this.pool.pop()) && void 0 !== qs ? qs : new ArrayBuffer(8192);
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3852` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3956) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb)))
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3860` → after: `L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3964) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860)

```diff
-         null !== this.nu ? this.nu.push({
+         null !== this.fb ? this.fb.push({
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3869` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3973) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3869)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.nu ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.fb ??= [])
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3892-L3893` → after: `L3996-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3996-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L3996-L3997) · [Before (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3892-L3893)

```diff
-         } catch (sF) {
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sF), this.lastLoss = `it did not start (${String(sF)})`, void this.start()
+         } catch (as) {
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", as), this.lastLoss = `it did not start (${String(as)})`, void this.start()
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4011) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907)

```diff
-             qG: KF.g.qG
+             bX: Ps.f.bX
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3909-L3910` → after: `L4013-L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4013-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4013-L4014) · [Before (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3909-L3910)

```diff
-         } catch (sF) {
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sF), this.lastLoss = `it could not be sent the module (${String(sF)})`, IF.terminate(), this.worker = null, void this.start()
+         } catch (as) {
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", as), this.lastLoss = `it could not be sent the module (${String(as)})`, qs.terminate(), this.worker = null, void this.start()
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3912-L3913` → after: `L4016-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4016-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4016-L4017) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3912-L3913)

```diff
-         this.watch = new cA.i(cA.g, (FF => {
-           this.lose((0, cA.l)(FF), (() => {
+         this.watch = new MY.i(MY.f, (ss => {
+           this.lose((0, MY.j)(ss), (() => {
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3922` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4026) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922)

```diff
-             const cF = this.nu;
+             const Ms = this.fb;
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3924` → after: `L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4028) · [Before (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924)

```diff
-               this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au);
+               this.coreWaits = !1, this.options.write(0, lq.le.WorldgenStarted, 0, 0, Yb);
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3927` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031) · [Before (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3927)

```diff
-             this.nu = null;
+             this.fb = null;
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3943` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4047) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943)

```diff
-             this.generated = !0, cF.status !== XI.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(cF.ticket, XI.Nd.WorldgenResult, cF.status, cF.workerUs, new Uint8Array(cF.bytes, 0, cF.len)), this.recycle(cF.bytes), cF.spare && this.recycle(cF.spare)
+             this.generated = !0, Ms.status !== lq.Ib.Trapped && (this.startsWithoutResult = 0), this.options.write(Ms.ticket, lq.le.WorldgenResult, Ms.status, Ms.workerUs, new Uint8Array(Ms.bytes, 0, Ms.len)), this.recycle(Ms.bytes), Ms.spare && this.recycle(Ms.spare)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3947` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3947)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${FF}`), this.lastLoss = FF, this.endWorker(), this.gone || (cF ? cF() : this.options.onWorkerLost(FF, this.generated), this.dropHeld(), this.nu = null, this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Ms ? Ms() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.fb = null, this.options.write(0, lq.le.WorldgenLost, lq.se.Lost,  … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3950` → after: `L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4054) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Gone, 0, Au)
+         this.gone = !0, this.dropHeld(), this.options.write(0, lq.le.WorldgenLost, lq.se.Gone, 0, Yb)
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4061) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957)

```diff
-         if (null !== this.nu) {
+         if (null !== this.fb) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3961-L3962` → after: `L4065-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4065-L4066) · [Before (L3961-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3961-L3962)

```diff
-             of this.nu) "generate" === FF.type && this.recycle(FF.bytes);
-           this.nu.length = 0
+             of this.fb) "generate" === ss.type && this.recycle(ss.bytes);
+           this.fb.length = 0
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969-L3975` → after: `L4073-L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4073-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4073-L4079) · [Before (L3969-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969-L3975)

```diff
-     var iu = IF(40728),
-       bu = IF(67),
-       ou = IF(2766),
-       ru = IF(44096),
-       Gu = IF(44243),
-       ku = IF(39067),
-       Qu = IF(40720);
+     var gb = qs(40772),
+       vb = qs(47),
+       Fb = qs(2831),
+       zb = qs(44187),
+       Xb = qs(44341),
+       db = qs(38988),
+       ob = qs(40764);
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3995` → after: `L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4099) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995)

```diff
-         probe: (IF, KF, sF) => {
+         probe: (qs, Ps, as) => {
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3997` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4101) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3997)

```diff
-             return ((IF, KF, sF) => {
+             return ((qs, Ps, as) => {
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3999` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4103) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L3999)

```diff
-                 case XI.dc.StackCheck:
+                 case lq.Hc.StackCheck:
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4001` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4001)

```diff
-                 case XI.dc.ConfirmMesh:
+                 case lq.Hc.ConfirmMesh:
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4003` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4107) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003)

```diff
-                 case XI.dc.IndexPassReplaced:
+                 case lq.Hc.IndexPassReplaced:
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4005` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4005)

```diff
-                 case XI.dc.ProductSubChanged:
+                 case lq.Hc.ProductSubChanged:
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4007-L4011` → after: `L4111-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4111-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4111-L4115) · [Before (L4007-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4007-L4011)

```diff
-                 case XI.dc.RenderStatus:
-                   return cF.Ju();
-                 case XI.dc.Held:
-                   return cF.nu();
-                 case XI.dc.PlayerKilledSubs:
+                 case lq.Hc.RenderStatus:
+                   return Ms.ob();
+                 case lq.Hc.Held:
+                   return Ms.fb();
+                 case lq.Hc.PlayerKilledSubs:
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4013` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4117) · [Before (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4013)

```diff
-                 case XI.kb: {
+                 case lq.sb: {
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015` → after: `L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4119) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015)

```diff
-                   return null === IF ? 0 : (0, Zs.l)(Zs.x, Zs.mb, [IF, new Zs.d((0, Zs.K)(FF()), KF, sF)]).written
+                   return null === qs ? 0 : (0, Na.n)(Na.x, Na.qb, [qs, new Na.c((0, Na.J)(ss()), Ps, as)]).written
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4020` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124) · [Before (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020)

```diff
-             })(IF, KF, sF)
+             })(qs, Ps, as)
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4022` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4022)

```diff
-             return XI.ac
+             return lq.zc
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4064` → after: `L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4064)

```diff
-     const fu = ["length", 0, 1, 33554432, 2, 67108864, 3, 151, "c", "e", "f", 96, "a", 60, "b", void 0, null, "s", "s=", "c3RhY2", "cw==", 4, 1e5, "g", 24, 1e3, "expire", "=", ";", ";path=", "/", "string", "stack", "name", "Q", 57, 238, 5, 7, 148, !1, 6, 201, 226, !0, "d", 159, 8 … [truncated]
+     const Qb = [1, "length", 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", 149, "a", 127, 1e5, 221, 143, 134, 13, 226, !1, "h", !0, "string", "stack", "name", "__GLOB", "AL__HE", "LPERS_", "_", 74, "c", "b", 23, 6, 237, 108, 182, 106, 204, 4, 67, 1023, 65536, 10, 55296, 56320, 12 … [truncated]
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4072-L4083` → after: `L4176-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4176-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176-L4185) · [Before (L4072-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4072-L4083)

```diff
-       let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : (...FF) => (FF[fu[0]] = fu[1], "OeNPRzZ" in Mu && function(...FF) {
-           FF[fu[0]] = fu[1]
-         }(), fu[16]),
-         IF = arguments[fu[0]] > fu[4] && arguments[fu[4]] !== fu[15] ? arguments[fu[4]] : fu[16],
-         KF = arguments[fu[0]] > fu[6] && arguments[fu[6]] !== fu[15] ? arguments[fu[6]] : "";
-       const sF = window,
-         AF = (0, Zs[fu[17]])("RXJyb3" + fu[128]),
-         uF = (0, Zs[fu[17]])(fu[19] + fu[18]),
-         iF = (0, Zs[fu[17]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         oF = (0, Zs[fu[17]])(fu[19] + "tUcmFjZUxpbWl0"),
-         rF = (0, Zs[fu[17]])("bmF0aXZl"),
-         GF = [(0, Zs[fu[17]])("bWFpbi5qcw=="), (0, Zs[fu[17]])("aW5kZXguanM="), (0, Zs[fu[17]])("dXNlcnNjcmlwdA=="), (0, Zs[fu[17]])("Y29udGVudC5q" + fu[20]), (0, Zs[fu[17]])("b3B0aW9ucy5q" + fu[20]), (0, Zs[fu[17]])("cG9wdXAuanM="), (0, Zs[fu[17]])("LnVzZXIuanM="), (0, Zs[fu[17] … [truncated]
+       let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : () => Qb[4],
+         qs = arguments[Qb[1]] > Qb[2] && arguments[Qb[2]] !== Qb[3] ? arguments[Qb[2]] : Qb[4],
+         Ps = arguments[Qb[1]] > Qb[5] && arguments[Qb[5]] !== Qb[3] ? arguments[Qb[5]] : "";
+       const as = window,
+         Ys = (Qb[6], Na[Qb[7]])("RXJyb3" + Qb[139]),
+         bs = (Qb[6], Na[Qb[7]])(Qb[8] + Qb[117]),
+         gs = (Qb[6], Na[Qb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         Fs = (Qb[6], Na[Qb[7]])(Qb[8] + "tUcmFjZUxpbWl0"),
+         zs = (Qb[6], Na[Qb[7]])("bmF0aXZl"),
+         Xs = [(Qb[6], Na[Qb[7]])("bWFpbi5qcw=="), (Qb[6], Na[Qb[7]])("aW5kZXguanM="), (Qb[6], Na[Qb[7]])("dXNlcnNjcmlwdA=="), (Qb[6], Na[Qb[7]])("Y29udGVudC5q" + Qb[9]), (Qb[6], Na[Qb[7]])("b3B0aW9ucy5q" + Qb[9]), (Qb[6], Na[Qb[7]])("cG9wdXAuanM="), (Qb[6], Na[Qb[7]])("LnVzZXIuan … [truncated]
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4085-L4086` → after: `L4187-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4187-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4187-L4203) · [Before (L4085-L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085-L4086)

```diff
-           let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40];
-           const IF = sF[AF],
+           "DmTHW8" + Qb[142] in Wb && function() {
+             var ss = function(...ss) {
+               Eb(ss[Qb[1]] = Qb[0], this.capacity = ss[Qb[6]], this.length = Qb[6], this.map = {}, this.head = Qb[4], this.tail = Qb[4])
+             };
+             Eb(ss.prototype.get = function(...ss) {
+               var Ms;
+               return Eb(ss[Qb[1]] = Qb[0], Ms = this.map[ss[Qb[6]]]), Ms ? (this.remove(Ms), this.insert(Ms.key, Ms.val), Ms.val) : -Qb[0]
+             }, ss.prototype.put = function(ss, Ms) {
+               this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, Ms)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, Ms)) : (this.insert(ss, Ms), this.length++)
+             }, ss.prototype.remove = function(...ss) {
+               Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ss[Qb[6]].prev, ss[-Qb[10]] = ss[Qb[6]].next), ss[-Qb[10]] && (ss[-Qb[10]].prev = ss[Qb[11]]), ss[Qb[11]] && (ss[Qb[11]].next = ss[-Qb[10]]), this.head === ss[Qb[6]] && (this.head = ss[-Qb[10]]), this.tail === ss[Qb[6]] && (this.ta … [truncated]
+             }, ss.prototype.insert = function(...ss) {
+               Eb(ss[Qb[1]] = Qb[2], ss[-Qb[12]] = new List(ss[Qb[6]], ss[Qb[0]]), this.tail ? (this.tail.next = ss[-Qb[12]], ss[-Qb[12]].prev = this.tail, this.tail = ss[-Qb[12]]) : (this.tail = ss[-Qb[12]], this.head = ss[-Qb[12]]), this.map[ss[Qb[6]]] = ss[-Qb[12]])
+             }, console.log(ss))
+           }();
+           let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
+ ... (1 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4089-L4114` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206) · [Before (L4089-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4089-L4114)

```diff
-             function BF() {
-               function FF(...FF) {
-                 return FF[fu[0]] = fu[2], FF[fu[1]][fu[2]] * fu[5] + (FF[fu[1]][fu[1]] < fu[1] ? fu[3] | FF[fu[1]][fu[1]] : FF[fu[1]][fu[1]])
-               }
- 
-               function cF(...FF) {
-                 switch (FF[fu[0]] = fu[2], ((FF[fu[1]] & fu[3]) !== fu[1]) * fu[2] + (FF[fu[1]] < fu[1]) * fu[4]) {
-                   case fu[1]:
-                     return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])];
-                   case fu[2]:
-                     return [FF[fu[1]] % fu[3] - fu[3], Math.trunc(FF[fu[1]] / fu[5]) + fu[2]];
-                   case fu[4]:
-                     return [((FF[fu[1]] + fu[3]) % fu[3] + fu[3]) % fu[3], Math.round(FF[fu[1]] / fu[5])];
-                   case fu[6]:
-                     return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])]
-                 }
- ... (10 more removed lines; see GitHub link above)
+             Ps[Fs] < Qb[13] && (Ps[Fs] = Qb[13])
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4116` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4116)

```diff
-             return fu[16]
+             return Qb[4]
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4118` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4210) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4118)

```diff
-           let bF = "string" === typeof(rF = (new IF)[uF]) ? rF : `${rF}`;
+           let vs = "string" === typeof(zs = (new qs)[bs]) ? zs : `${zs}`;
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4122-L4126` → after: `L4214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4214) · [Before (L4122-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122-L4126)

```diff
-           typeof QF === fu[121] + fu[122] && (0, Zs[fu[123]])(QF, IF, [kF]);
-           let YF = kF[uF];
-           cF && (bF = (0, bu[fu[23]])(bF), typeof YF === fu[31] && (YF = (0, bu[fu[23]])(YF)));
-           const zF = FF ? GF[fu[0]] : GF[fu[0]] - fu[2];
-           for (let JF = fu[1]; JF < zF; JF++) {
+           if (typeof os === Qb[130] + Qb[131]) {
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4128` → after: `L4216-L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4216-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4216-L4220) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4128)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[12]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", FF[fu[14]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", FF[fu[8]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-19 … [truncated]
+               Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
+                 for (Eb(ss[Qb[1]] = Qb[0], ss[-Qb[15]] = ss[Qb[6]].length, ss[Qb[16]] = [], ss[Qb[18]] = Qb[6]), ss[Qb[14]] = Qb[6]; ss[Qb[14]] < ss[-Qb[15]]; ss[Qb[14]]++) ss[Qb[16]].push(ss[Qb[14]] !== Qb[6] && ss[Qb[6]][ss[Qb[14]]] > ss[Qb[6]][ss[Qb[14]] - Qb[0]] ? ss[Qb[16]][ … [truncated]
+                 for (ss[-Qb[17]] = ss[-Qb[15]] - Qb[0]; ss[-Qb[17]] >= Qb[6]; ss[-Qb[17]]--) ss[-Qb[17]] !== ss[-Qb[15]] - Qb[0] && ss[Qb[6]][ss[-Qb[17]]] > ss[Qb[6]][ss[-Qb[17]] + Qb[0]] && (ss[Qb[16]][ss[-Qb[17]]] = Math.max(ss[Qb[16]][ss[-Qb[17]]], ss[Qb[16]][ss[-Qb[17]] + Qb[ … [truncated]
+                 return ss[Qb[18]]
+               }, console.log(ss[Qb[11]]))
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4130` → after: `L4222-L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4222-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4222-L4226) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4130)

```diff
-             if ("ZTZb2T" + fu[23] in Mu && SF(), Yu(bF, GF[JF])) {
+             "sX5MECM" in Wb && is(), (Qb[6], Na[Qb[132]])(os, qs, [ds])
+           }
+           let Bs = ds[bs];
+           if (Ms) {
+             function Ds(...ss) {
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4132` → after: `L4228-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4228-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4228-L4233) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4132)

```diff
-                 FF[fu[0]] = fu[1]
+                 if (ss[Qb[1]] = Qb[0], !ss[Qb[6]]) return -Qb[0];
+                 const qs = Ms(ss[Qb[6]].left),
+                   Ps = Ms(ss[Qb[6]].right),
+                   as = Math.abs(qs - Ps);
+                 if (qs === 1 / 0 || Ps === 1 / 0 || as > Qb[0]) return 1 / 0;
+                 return Math.max(qs, Ps) + Qb[0]
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4134-L4136` → after: `L4235-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4235-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4235-L4253) · [Before (L4134-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4134-L4136)

```diff
-               return "nEerZW" + fu[34] in Mu && VF(), {
-                 [fu[32]]: bF,
-                 [fu[33]]: GF[JF]
+               ss[Qb[1]] = Qb[6], window[Qb[25] + Qb[26] + Qb[27] + Qb[28]] = {
+                 buildCharacterMap: function(...ss) {
+                   ss[Qb[1]] = Qb[0];
+                   const Ms = {};
+                   for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
+                   return Ms
+                 },
+                 isAnagrams: function(...ss) {
+                   ss[Qb[1]] = Qb[2];
+                   const Ms = buildCharMap(ss[Qb[6]]),
+                     qs = buildCharMap(ss[Qb[0]]);
+                   for (let Ps in Ms)
+                     if (Ms[Ps] !== qs[Ps]) return Qb[19];
+                   return Object.keys(Ms).length !== Object.keys(qs).length ? Qb[19] : Qb[21]
+                 },
+                 isBalanced: function(ss) {
+ ... (3 more added lines; see GitHub link above)
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4139-L4141` → after: `L4256-L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4256-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4256-L4275) · [Before (L4139-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4139-L4141)

```diff
-             if (typeof YF === fu[31] && Yu(YF, GF[JF])) return {
-               [fu[32]]: YF,
-               [fu[33]]: GF[JF]
+             "ecrEJw" in Wb && Ds(), vs = (Qb[6], vb[Qb[20]])(vs), typeof Bs === Qb[22] && (Bs = (Qb[6], vb[Qb[20]])(Bs))
+           }
+           const Os = ss ? Xs[Qb[1]] : Xs[Qb[1]] - Qb[0];
+           for (let ts = Qb[6]; ts < Os; ts++) {
+             if ("go4N7s" + Qb[20] in Wb && (module.exports = async (ss = () => {
+                 throw new Error("No redacted path provided")
+               }) => {
+                 const Ms = new Set(process.argv.slice(Qb[2]));
+                 if (!Ms.has("--version")) {
+                   if (Ms.size !== Qb[0]) return Qb[19];
+                   if (!Ms.has("-v")) return Qb[19]
+                 }
+                 return await (async () => void 0 === await ss() ? " (local)" : "")(), Qb[21]
+               }), Bb(vs, Xs[ts])) return {
+               [Qb[23]]: vs,
+               [Qb[24]]: Xs[ts]
+ ... (4 more added lines; see GitHub link above)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4144` → after: `L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4278) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4144)

```diff
-           return fu[16]
+           return Qb[4]
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4147-L4156` → after: `L4281-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4281-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4281-L4282) · [Before (L4147-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4147-L4156)

```diff
-           return "Ufa3AO" + fu[34] in Mu && function(...FF) {
-             eu(FF[fu[0]] = fu[1], FF[fu[10]] = function(...cF) {
-               return eu(cF[fu[0]] = fu[4], cF[fu[4]] = [], cF[fu[35]] = cF[fu[1]].length, cF[fu[1]].sort(((FF, cF) => FF - cF)), FF[fu[36]](cF[fu[4]], [], fu[1], cF[fu[35]], cF[fu[1]], cF[fu[2]])), cF[fu[4]]
-             }, FF[fu[36]] = function(...cF) {
-               if (eu(cF[fu[0]] = fu[41], cF[fu[39]] = fu[16]), !(cF[fu[37]] < fu[1])) {
-                 if (cF[fu[37]] === fu[1]) return cF[fu[1]].push(cF[fu[2]]);
-                 for (cF[fu[38]] = cF[fu[4]]; cF[fu[38]] < cF[fu[6]] && !(cF[fu[21]][cF[fu[38]]] > cF[fu[37]]); cF[fu[38]]++) cF[fu[38]] > cF[fu[4]] && cF[fu[21]][cF[fu[38]]] === cF[fu[21]][cF[fu[38]] - fu[2]] || eu(cF[fu[39]] = Array.from(cF[fu[2]]), cF[fu[39]].push(cF[fu[21]][cF … [truncated]
-               }
-             }, console.log(FF[fu[10]]))
-           }(), kF(FF, arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40]) !== fu[16]
+           let Ms = arguments[Qb[1]] > Qb[0] && arguments[Qb[0]] !== Qb[3] ? arguments[Qb[0]] : Qb[19];
+           return ds(ss, Ms) !== Qb[4]
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4158-L4163` → after: `L4284-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4284-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4284-L4289) · [Before (L4158-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4158-L4163)

```diff
-       let YF = fu[16],
-         zF = fu[16],
-         BF = fu[16],
-         JF = fu[16],
-         SF = fu[16],
-         VF = fu[16];
+       let Bs = Qb[4],
+         Os = Qb[4],
+         is = Qb[4],
+         Ds = Qb[4],
+         ts = Qb[4],
+         Gs = Qb[4];
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4165-L4170` → after: `L4291-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4291-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4291-L4325) · [Before (L4165-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4165-L4170)

```diff
-         FF[fu[0]] = fu[2], "b3Pmb2" in Mu && function(...FF) {
-           eu(FF[fu[0]] = fu[1], FF[fu[43]] = function(...cF) {
-             return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
-           }, FF[fu[2]] = function(...cF) {
-             return eu(cF[fu[0]] = fu[38], cF[fu[42]] = fu[40]), cF[fu[37]] >= cF[fu[4]].length ? fu[44] : cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] !== fu[15] ? cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] : (cF[fu[4]][cF[fu[37]]] === cF[fu[1]][cF[fu[6]]] && cF … [truncated]
-           }, console.log(FF[fu[43]]))
+         ss[Qb[1]] = Qb[0], "oD6gE53" in Wb && function() {
+           function ss(...ss) {
+             ss[Qb[1]] = Qb[0];
+             const Ms = {};
+             for (let qs of ss[Qb[6]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + Qb[0] || Qb[0];
+             return Ms
+           }
+ 
+           function Ms(ss, Ms) {
+             const qs = buildCharMap(ss),
+               Ps = buildCharMap(Ms);
+             for (let as in qs)
+               if (qs[as] !== Ps[as]) return Qb[19];
+             return Object.keys(qs).length !== Object.keys(Ps).length ? Qb[19] : Qb[21]
+           }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4174-L4188` → after: `L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4329) · [Before (L4174-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4174-L4188)

```diff
-             FF[fu[0]] = fu[1];
-             const cF = require("path"),
-               {
-                 version: IF
-               } = require("../../package"),
-               {
-                 version: KF
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: sF
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: AF
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, fu[96] + fu[97] + fu[98])
+             Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[-Qb[29]] = Qb[119] + Qb[120] + Qb[121] + Qb[122], ss[Qb[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)= … [truncated]
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4190` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4331) · [Before (L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4190)

```diff
-           return "_mNtcu" + fu[12] in Mu && cF(), FF[fu[1]]()
+           return "L0zVhe" + Qb[161] in Wb && Ms(), ss[Qb[6]]()
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4194-L4196` → after: `L4335-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4335-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4335-L4343) · [Before (L4194-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194-L4196)

```diff
-             eu(FF = function(cF, IF, KF, sF, AF, uF, iF) {
-               var bF = fu[40];
-               return uF >= KF.length ? fu[44] : iF["" + sF + AF + uF] !== fu[15] ? iF["" + sF + AF + uF] : (KF[uF] === cF[sF] && KF[uF] === IF[AF] ? bF = FF(cF, IF, KF, sF + fu[2], AF, uF + fu[2], iF) || FF(cF, IF, KF, sF, AF + fu[2], uF + fu[2], iF) : KF[uF] === cF[sF] ? bF = FF … [truncated]
+             Eb(ss = function(...Ms) {
+               if (Eb(Ms[Qb[1]] = Qb[5], Ms[Qb[11]] = {}), Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] !== Qb[3]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]];
+               if (Ms[Qb[0]] === Ms[Qb[2]]) return Qb[21];
+               for (Ms[Qb[31]] = Qb[6]; Ms[Qb[31]] < Ms[Qb[0]].length; Ms[Qb[31]]++) Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[0]][Ms[Qb[31]]]] = Qb[6]), Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] === Qb[3] && (Ms[Qb[11]][Ms[Qb[2]][Ms[Qb[31]]]] = Qb[6]), Eb(Ms[Qb[11] … [truncated]
+               for (Ms[-Qb[32]] in Ms[Qb[11]])
+                 if (Ms[Qb[11]][Ms[-Qb[32]]] !== Qb[6]) return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19];
+               for (Ms[Qb[33]] = Qb[0]; Ms[Qb[33]] < Ms[Qb[0]].length; Ms[Qb[33]]++)
+                 if (ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Qb[6], Ms[Qb[33]])) && ss(Ms[Qb[6]], Ms[Qb[0]].substr(Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[33]])) || ss(Ms[Qb[6]], Ms[Qb[0]].substr(Qb[6], Ms[Qb[33]]), Ms[Qb[2]].substr(Ms[Qb[2]].length - Ms[Qb … [truncated]
+               return Ms[Qb[6]][Ms[Qb[0]] + Ms[Qb[2]]] = Qb[19], Qb[19]
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4198` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4345) · [Before (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4198)

```diff
-               return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF(cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
+               return Ms[Qb[1]] = Qb[2], ss({}, Ms[Qb[6]], Ms[Qb[0]])
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4201` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4348) · [Before (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4201)

```diff
-           return "YMl6wG" + fu[95] in Mu && IF(), fu[44]
+           return "OIcpXc" in Wb && qs(), Qb[21]
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4204-L4206` → after: `L4351-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4351-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4351-L4432) · [Before (L4204-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4204-L4206)

```diff
-       let RF = fu[40];
-       const pF = () => {
-           if (!RF && (0, Zs[fu[130]])()) {
+       let Us = Qb[19];
+       const Qs = (...ss) => {
+           ss[Qb[1]] = Qb[6], "XASs1D" in Wb && function(...ss) {
+             Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(...ss) {
+               for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[35]] = ss[Qb[6]].length, ss[-Qb[38]] = [], ss[-Qb[36]] = Qb[6], ss[-Qb[37]] = Qb[6], ss[Qb[6]].sort(((ss, Ms) => ss - Ms))), ss[-Qb[34]] = Qb[6]; ss[-Qb[34]] < ss[Qb[35]]; ss[-Qb[34]]++)
+                 if (!(ss[-Qb[34]] > Qb[6] && ss[Qb[6]][ss[-Qb[34]]] === ss[Qb[6]][ss[-Qb[34]] - Qb[0]]))
+                   for (Eb(ss[-Qb[36]] = ss[-Qb[34]] + Qb[0], ss[-Qb[37]] = ss[Qb[35]] - Qb[0]); ss[-Qb[36]] < ss[-Qb[37]];)
+                     if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] < Qb[6]) ss[-Qb[36]]++;
+                     else if (ss[Qb[6]][ss[-Qb[34]]] + ss[Qb[6]][ss[-Qb[36]]] + ss[Qb[6]][ss[-Qb[37]]] > Qb[6]) ss[-Qb[37]]--;
+               else {
+                 for (ss[-Qb[38]].push([ss[Qb[6]][ss[-Qb[34]]], ss[Qb[6]][ss[-Qb[36]]], ss[Qb[6]][ss[-Qb[37]]]]); ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[36]]] === ss[Qb[6]][ss[-Qb[36]] + Qb[0]];) ss[-Qb[36]]++;
+                 for (; ss[-Qb[36]] < ss[-Qb[37]] && ss[Qb[6]][ss[-Qb[37]]] === ss[Qb[6]][ss[-Qb[37]] - Qb[0]];) ss[-Qb[37]]--;
+                 Eb(ss[-Qb[36]]++, ss[-Qb[37]]--)
+               }
+               return ss[-Qb[38]]
+             }, console.log(ss[Qb[11]]))
+ ... (66 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4217` → after: `L4434-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4434-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4434-L4439) · [Before (L4208-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208-L4217)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[46]] = function(...FF) {
-                 for (eu(FF[fu[0]] = fu[2], FF[fu[6]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[45]] = fu[1], FF[fu[9]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[37]] = fu[1]; FF[fu[37]] < FF[fu[6]]; FF[fu[37]]++)
-                   if (!(FF[fu[37]] > fu[1] && FF[fu[1]][FF[fu[37]]] === FF[fu[1]][FF[fu[37]] - fu[2]]))
-                     for (eu(FF[fu[45]] = FF[fu[37]] + fu[2], FF[fu[9]] = FF[fu[6]] - fu[2]); FF[fu[45]] < FF[fu[9]];)
-                       if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] < fu[1]) FF[fu[45]]++;
-                       else if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] > fu[1]) FF[fu[9]]--;
-                 else {
-                   for (FF[fu[4]].push([FF[fu[1]][FF[fu[37]]], FF[fu[1]][FF[fu[45]]], FF[fu[1]][FF[fu[9]]]]); FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[45]]] === FF[fu[1]][FF[fu[45]] + fu[2]];) FF[fu[45]]++;
-                   for (; FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[9]]] === FF[fu[1]][FF[fu[9]] - fu[2]];) FF[fu[9]]--;
-                   eu(FF[fu[45]]++, FF[fu[9]]--)
+               Eb(ss[Qb[1]] = Qb[6], ss[Qb[30]] = function(...Ms) {
+                 return Eb(Ms[Qb[1]] = Qb[2], Ms[Qb[11]] = [], Ms[Qb[5]] = Ms[Qb[6]].length, Ms[Qb[6]].sort(((ss, Ms) => ss - Ms)), ss[Qb[0]](Ms[Qb[11]], [], Qb[6], Ms[Qb[5]], Ms[Qb[6]], Ms[Qb[0]])), Ms[Qb[11]]
+               }, ss[Qb[0]] = function(...Ms) {
+                 if (Eb(Ms[Qb[1]] = Qb[33], Ms[Qb[33]] = Qb[4]), !(Ms[Qb[65]] < Qb[6])) {
+                   if (Ms[Qb[65]] === Qb[6]) return Ms[Qb[6]].push(Ms[Qb[0]]);
+                   for (Ms[Qb[31]] = Ms[Qb[2]]; Ms[Qb[31]] < Ms[Qb[5]] && !(Ms[Qb[39]][Ms[Qb[31]]] > Ms[Qb[65]]); Ms[Qb[31]]++) Ms[Qb[31]] > Ms[Qb[2]] && Ms[Qb[39]][Ms[Qb[31]]] === Ms[Qb[39]][Ms[Qb[31]] - Qb[0]] || Eb(Ms[Qb[33]] = Array.from(Ms[Qb[0]]), Ms[Qb[33]].push(Ms[Qb[39]][ … [truncated]
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4219-L4220` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441) · [Before (L4219-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4219-L4220)

```diff
-                 return FF[fu[4]]
-               }, console.log(FF[fu[46]]))
+               }, console.log(ss[Qb[30]]))
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4222` → after: `L4443-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4443-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4443-L4445) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4222)

```diff
-             "aXvSzb" in Mu && FF(), RF = fu[44]
+             return "TXUl5G" + Qb[30] in Wb && Ms(), ss[Qb[6]]()
+           } catch {
+             return Qb[3]
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4226` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4449) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4226)

```diff
-           FF[fu[0]] = fu[2];
+           ss[Qb[1]] = Qb[0];
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4231-L4234` → after: `L4452-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4452-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4452-L4453) · [Before (L4231-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4231-L4234)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[68]] = function(...FF) {
-                 function cF(...FF) {
-                   return FF[fu[0]] = fu[4], uF(sF(iF(FF[fu[1]]), iF(FF[fu[2]])))
-                 }
+               Eb(ss[Qb[1]] = Qb[6], ss[Qb[31]] = function() {
+                 var ss, Ms, qs = Qb[6];
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4236-L4247` → after: `L4455-L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4455-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4455-L4456) · [Before (L4236-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4236-L4247)

```diff
-                 function KF(FF, cF, IF) {
-                   return function(...FF) {
-                     var cF, IF, KF, sF;
-                     for (eu(FF[fu[0]] = fu[4], FF[fu[4]] = FF[fu[2]].length, FF[fu[55]] = Array()), FF[fu[8]] = Array(Math.ceil(FF[fu[1]].length / fu[4])), cF = fu[1]; cF < FF[fu[8]].length; cF++) FF[fu[8]][cF] = FF[fu[1]].charCodeAt(cF * fu[4]) << fu[47] | FF[fu[1]].charCodeAt(c … [truncated]
-                     for (; FF[fu[8]].length > fu[1];) {
-                       for (eu(sF = Array(), KF = fu[1]), cF = fu[1]; cF < FF[fu[8]].length; cF++) eu(KF = (KF << fu[48]) + FF[fu[8]][cF], IF = Math.floor(KF / FF[fu[4]]), KF -= IF * FF[fu[4]]), (sF.length > fu[1] || IF > fu[1]) && (sF[sF.length] = IF);
-                       eu(FF[fu[55]][FF[fu[55]].length] = KF, FF[fu[8]] = sF)
-                     }
-                     for (FF[fu[45]] = "", cF = FF[fu[55]].length - fu[2]; cF >= fu[1]; cF--) FF[fu[45]] += FF[fu[2]].charAt(FF[fu[55]][cF]);
-                     for (FF[fu[9]] = Math.ceil(FF[fu[1]].length * fu[47] / (Math.log(FF[fu[2]].length) / Math.log(fu[4]))), cF = FF[fu[45]].length; cF < FF[fu[9]]; cF++) FF[fu[45]] = FF[fu[2]][fu[1]] + FF[fu[45]];
-                     return FF[fu[45]]
-                   }(sF(iF(FF), iF(cF)), IF)
+                 function Ps(ss, Ms) {
+                   return gs(Ys(vs(ss), vs(Ms)))
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4250-L4258` → after: `L4459-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4459-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4459-L4471) · [Before (L4250-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4250-L4258)

```diff
-                 function sF(FF, cF) {
-                   var IF, KF, sF = bF(FF);
-                   sF.length > fu[48] && (sF = SF(sF, FF.length * fu[47]));
-                   var AF = Array(fu[48]),
-                     uF = Array(fu[48]);
-                   for (IF = fu[1]; IF < fu[48]; IF++) eu(AF[IF] = 909522486 ^ sF[IF], uF[IF] = 1549556828 ^ sF[IF]);
-                   return KF = SF(AF.concat(bF(cF)), fu[50] + cF.length * fu[47]), oF(SF(uF.concat(KF), function(...FF) {
-                     if (FF[fu[0]] = fu[6], FF[fu[1]] === fu[49]) return FF[fu[2]] + FF[fu[4]]
-                   }(fu[49], fu[50], fu[99])))
+                 function as(...ss) {
+                   return ss[Qb[1]] = Qb[5],
+                     function(...ss) {
+                       var Ms, qs, Ps, as;
+                       for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[73]] = ss[Qb[0]].length, ss[-Qb[74]] = Array()), ss[Qb[39]] = Array(Math.ceil(ss[Qb[6]].length / Qb[2])), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) ss[Qb[39]][Ms] = ss[Qb[6]].charCodeAt(Ms * Qb[2]) << Qb[67] | ss[Qb[6]].char … [truncated]
+                       for (; ss[Qb[39]].length > Qb[6];) {
+                         for (Eb(as = Array(), Ps = Qb[6]), Ms = Qb[6]; Ms < ss[Qb[39]].length; Ms++) Eb(Ps = (Ps << Qb[66]) + ss[Qb[39]][Ms], qs = Math.floor(Ps / ss[-Qb[73]]), Ps -= qs * ss[-Qb[73]]), (as.length > Qb[6] || qs > Qb[6]) && (as[as.length] = qs);
+                         Eb(ss[-Qb[74]][ss[-Qb[74]].length] = Ps, ss[Qb[39]] = as)
+                       }
+                       for (ss[Qb[60]] = "", Ms = ss[-Qb[74]].length - Qb[0]; Ms >= Qb[6]; Ms--) ss[Qb[60]] += ss[Qb[0]].charAt(ss[-Qb[74]][Ms]);
+                       for (ss[Qb[33]] = Math.ceil(ss[Qb[6]].length * Qb[67] / (Math.log(ss[Qb[0]].length) / Math.log(Qb[2]))), Ms = ss[Qb[60]].length; Ms < ss[Qb[33]]; Ms++) ss[Qb[60]] = ss[Qb[0]][Qb[6]] + ss[Qb[60]];
+                       return ss[Qb[60]]
+                     }(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])), ss[Qb[2]])
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261-L4269` → after: `L4474-L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4474-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4474-L4481) · [Before (L4261-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261-L4269)

```diff
-                 function AF(cF) {
-                   var IF, KF, AF, uF;
-                   try {
-                     FF[fu[12]]
-                   } catch (sF) {
-                     FF[fu[12]] = fu[1]
-                   }
-                   for (eu(IF = FF[fu[12]] ? fu[51] + "6789ABCDEF" : fu[51] + "6789abcdef", KF = "", AF = void 0), uF = fu[1]; uF < cF.length; uF++) eu(AF = cF.charCodeAt(uF), KF += IF.charAt(AF >>> fu[21] & fu[52]) + IF.charAt(AF & fu[52]));
-                   return KF
+                 function Ys(...ss) {
+                   Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = Fs(ss[Qb[6]])), ss[Qb[2]].length > Qb[66] && (ss[Qb[2]] = Gs(ss[Qb[2]], ss[Qb[6]].length * Qb[67]));
+                   var Ms = Array(Qb[66]),
+                     qs = Array(Qb[66]);
+                   for (ss[Qb[31]] = Qb[6]; ss[Qb[31]] < Qb[66]; ss[Qb[31]]++) Eb(Ms[ss[Qb[31]]] = 909522486 ^ ss[Qb[2]][ss[Qb[31]]], qs[ss[Qb[31]]] = 1549556828 ^ ss[Qb[2]][ss[Qb[31]]]);
+                   return ss[Qb[30]] = Gs(Ms.concat(Fs(ss[Qb[0]])), Qb[70] + ss[Qb[0]].length * Qb[67]), zs(Gs(qs.concat(ss[Qb[30]]), function(ss, Ms, qs) {
+                     if (ss === Qb[68] + Qb[69]) return Ms + qs
+                   }(Qb[68] + Qb[69], Qb[70], Qb[87])))
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4273-L4277` → after: `L4485-L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4485-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4485-L4493) · [Before (L4273-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4273-L4277)

```diff
-                   cF[fu[0]] = fu[2];
-                   try {
-                     FF[fu[14]]
-                   } catch (IF) {
-                     FF[fu[14]] = ""
+                   for (ss[Qb[1]] = Qb[0], Eb(ss[Qb[0]] = qs ? Qb[71] + "6789ABCDEF" : Qb[71] + "6789abcdef", ss[Qb[2]] = "", ss[Qb[30]] = Qb[3]), ss[Qb[72]] = Qb[6]; ss[Qb[72]] < ss[Qb[6]].length; ss[Qb[72]]++) Eb(ss[Qb[30]] = ss[Qb[6]].charCodeAt(ss[Qb[72]]), ss[Qb[2]] += ss[Qb[ … [truncated]
+                   return ss[Qb[2]]
+                 }
+ 
+                 function gs(Ms) {
+                   var qs, Ps, as, Ys;
+                   for (Eb(qs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Qb[118], Ps = "", as = Ms.length), Ys = Qb[6]; Ys < as; Ys += Qb[5]) {
+                     var bs, gs = Ms.charCodeAt(Ys) << Qb[66] | (Ys + Qb[0] < as ? Ms.charCodeAt(Ys + Qb[0]) << Qb[67] : Qb[6]) | (Ys + Qb[2] < as ? Ms.charCodeAt(Ys + Qb[2]) : Qb[6]);
+                     for (bs = Qb[6]; bs < Qb[39]; bs++) Ys * Qb[67] + bs * Qb[33] > Ms.length * Qb[67] ? Ps += ss : Ps += qs.charAt(gs >>> Qb[33] * (Qb[5] - bs) & Qb[47])
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4279-L4281` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4495) · [Before (L4279-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4279-L4281)

```diff
-                   for (eu(cF[fu[54]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + fu[30], cF[fu[14]] = "", cF[fu[8]] = cF[fu[1]].length), cF[fu[45]] = fu[1]; cF[fu[45]] < cF[fu[8]]; cF[fu[45]] += fu[6])
-                     for (cF[fu[9]] = cF[fu[1]].charCodeAt(cF[fu[45]]) << fu[48] | (cF[fu[45]] + fu[2] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[2]) << fu[47] : fu[1]) | (cF[fu[45]] + fu[4] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[4]) : fu[1]), cF[-fu[53]] = fu[ … [truncated]
-                   return cF[fu[14]]
+                   return Ps
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4286-L4287` → after: `L4500-L4501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4500-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4500-L4501) · [Before (L4286-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4286-L4287)

```diff
-                   for (eu(FF[fu[0]] = fu[2], FF[fu[12]] = "", FF[fu[14]] = -fu[2]); ++FF[fu[14]] < FF[fu[1]].length;) eu(cF = FF[fu[1]].charCodeAt(FF[fu[14]]), IF = FF[fu[14]] + fu[2] < FF[fu[1]].length ? FF[fu[1]].charCodeAt(FF[fu[14]] + fu[2]) : fu[1]), fu[70] <= cF && cF <= fu … [truncated]
-                   return FF[fu[12]]
+                   for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[77]] = "", ss[Qb[31]] = -Qb[0]); ++ss[Qb[31]] < ss[Qb[6]].length;) Eb(Ms = ss[Qb[6]].charCodeAt(ss[Qb[31]]), qs = ss[Qb[31]] + Qb[0] < ss[Qb[6]].length ? ss[Qb[6]].charCodeAt(ss[Qb[31]] + Qb[0]) : Qb[6]), Qb[44] <= Ms && Ms <= Qb … [truncated]
+                   return ss[Qb[77]]
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4290-L4293` → after: `L4504-L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4504-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4504-L4508) · [Before (L4290-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4290-L4293)

```diff
-                 function bF(...FF) {
-                   for (eu(FF[fu[0]] = fu[2], FF[-fu[61]] = Array(FF[fu[1]].length >> fu[4])), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[-fu[61]].length; FF[fu[4]]++) FF[-fu[61]][FF[fu[4]]] = fu[1];
-                   for (FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[47]; FF[fu[4]] += fu[47]) FF[-fu[61]][FF[fu[4]] >> fu[37]] |= (FF[fu[1]].charCodeAt(FF[fu[4]] / fu[47]) & fu[60]) << fu[24] - FF[fu[4]] % fu[62];
-                   return FF[-fu[61]]
+                 function Fs(ss) {
+                   var Ms, qs = Array(ss.length >> Qb[2]);
+                   for (Ms = Qb[6]; Ms < qs.length; Ms++) qs[Ms] = Qb[6];
+                   for (Ms = Qb[6]; Ms < ss.length * Qb[67]; Ms += Qb[67]) qs[Ms >> Qb[65]] |= (ss.charCodeAt(Ms / Qb[67]) & Qb[54]) << Qb[83] - Ms % Qb[82];
+                   return qs
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4297-L4298` → after: `L4512-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4512-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512-L4513) · [Before (L4297-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4297-L4298)

```diff
-                   for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = ""), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[62]; FF[fu[4]] += fu[47]) FF[fu[2]] += String.fromCharCode(FF[fu[1]][FF[fu[4]] >> fu[37]] >>> fu[24] - FF[fu[4]] % fu[62] & fu[60]);
-                   return FF[fu[2]]
+                   for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = ""), ss[Qb[31]] = Qb[6]; ss[Qb[31]] < ss[Qb[6]].length * Qb[82]; ss[Qb[31]] += Qb[67]) ss[Qb[11]] += String.fromCharCode(ss[Qb[6]][ss[Qb[31]] >> Qb[65]] >>> Qb[83] - ss[Qb[31]] % Qb[82] & Qb[54]);
+                   return ss[Qb[11]]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4302` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4517) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4302)

```diff
-                   return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]] | FF[fu[1]] << fu[62] - FF[fu[2]]
+                   return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]] | ss[Qb[6]] << Qb[82] - ss[Qb[0]]
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4306` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4521) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4306)

```diff
-                   return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]]
+                   return ss[Qb[1]] = Qb[2], ss[Qb[6]] >>> ss[Qb[0]]
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4310` → after: `L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4525) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4310)

```diff
-                   return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ ~FF[fu[1]] & FF[fu[4]]
+                   return ss[Qb[1]] = Qb[5], ss[Qb[6]] & ss[Qb[0]] ^ ~ss[Qb[6]] & ss[Qb[2]]
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4313-L4314` → after: `L4528-L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4528-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4528-L4529) · [Before (L4313-L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4313-L4314)

```diff
-                 function QF(...FF) {
-                   return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ FF[fu[1]] & FF[fu[4]] ^ FF[fu[2]] & FF[fu[4]]
+                 function Bs(ss, Ms, qs) {
+                   return ss & Ms ^ ss & qs ^ Ms & qs
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4318` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4533) · [Before (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4318)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[4]) ^ rF(FF[fu[1]], fu[159]) ^ rF(FF[fu[1]], 22)
+                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[2]) ^ Xs(ss[Qb[6]], Qb[17]) ^ Xs(ss[Qb[6]], Qb[85])
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4322` → after: `L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4537) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4322)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[41]) ^ rF(FF[fu[1]], fu[93]) ^ rF(FF[fu[1]], 25)
+                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[33]) ^ Xs(ss[Qb[6]], Qb[167]) ^ Xs(ss[Qb[6]], 25)
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4326` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4541) · [Before (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4326)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[38]) ^ rF(FF[fu[1]], fu[63]) ^ GF(FF[fu[1]], fu[6])
+                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], Qb[62]) ^ Xs(ss[Qb[6]], Qb[63]) ^ ds(ss[Qb[6]], Qb[5])
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4330` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4545) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4330)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], 17) ^ rF(FF[fu[1]], fu[65]) ^ GF(FF[fu[1]], fu[64])
+                   return ss[Qb[1]] = Qb[0], Xs(ss[Qb[6]], 17) ^ Xs(ss[Qb[6]], Qb[84]) ^ ds(ss[Qb[6]], Qb[43])
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4334-L4337` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4549-L4552) · [Before (L4334-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4334-L4337)

```diff
-                   var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, SF, tF;
-                   for (eu(cF[fu[0]] = fu[4], cF[-fu[11]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), cF[fu[14]] = new Array(fu[66])), eu(cF[fu[1]][cF[fu[2]] >> fu[37]] |= fu[58] << fu[24] - cF[fu[2]] % fu[62], cF[ … [truncated]
-                     for (eu(IF = cF[-fu[11]][fu[1]], KF = cF[-fu[11]][fu[2]], sF = cF[-fu[11]][fu[4]], AF = cF[-fu[11]][fu[6]], uF = cF[-fu[11]][fu[21]], iF = cF[-fu[11]][fu[37]], bF = cF[-fu[11]][fu[41]], oF = cF[-fu[11]][fu[38]]), GF = fu[1]; GF < fu[66]; GF++) eu(cF[fu[14]][GF … [truncated]
-                     eu(cF[-fu[11]][fu[1]] = VF(IF, cF[-fu[11]][fu[1]]), cF[-fu[11]][fu[2]] = VF(KF, cF[-fu[11]][fu[2]]), cF[-fu[11]][fu[4]] = VF(sF, cF[-fu[11]][fu[4]]), cF[-fu[11]][fu[6]] = VF(AF, cF[-fu[11]][fu[6]]), cF[-fu[11]][fu[21]] = VF(uF, cF[-fu[11]][fu[21]]), cF[-fu[11] … [truncated]
+                   var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, Gs;
+                   for (Eb(ss[Qb[1]] = Qb[2], ss[-Qb[85]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[Qb[5]] = new Array(Qb[74])), Eb(ss[Qb[6]][ss[Qb[0]] >> Qb[65]] |= Qb[48] << Qb[83] - ss[Qb[0]] % Qb[82], ss[Q … [truncated]
+                     for (Eb(qs = ss[-Qb[85]][Qb[6]], Ps = ss[-Qb[85]][Qb[0]], as = ss[-Qb[85]][Qb[2]], Ys = ss[-Qb[85]][Qb[5]], bs = ss[-Qb[85]][Qb[39]], gs = ss[-Qb[85]][Qb[65]], vs = ss[-Qb[85]][Qb[33]], Fs = ss[-Qb[85]][Qb[62]]), Xs = Qb[6]; Xs < Qb[74]; Xs++) Eb(Xs < Qb[66] ? … [truncated]
+                     Eb(ss[-Qb[85]][Qb[6]] = Zs(qs, ss[-Qb[85]][Qb[6]]), ss[-Qb[85]][Qb[0]] = Zs(Ps, ss[-Qb[85]][Qb[0]]), ss[-Qb[85]][Qb[2]] = Zs(as, ss[-Qb[85]][Qb[2]]), ss[-Qb[85]][Qb[5]] = Zs(Ys, ss[-Qb[85]][Qb[5]]), ss[-Qb[85]][Qb[39]] = Zs(bs, ss[-Qb[85]][Qb[39]]), ss[-Qb[85] … [truncated]
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4339` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4554) · [Before (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4339)

```diff
-                   return cF[-fu[11]]
+                   return ss[-Qb[85]]
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4342-L4344` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4557-L4558) · [Before (L4342-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4342-L4344)

```diff
-                 function VF(FF, cF) {
-                   var IF = (FF & fu[67]) + (cF & fu[67]);
-                   return (FF >> fu[48]) + (cF >> fu[48]) + (IF >> fu[48]) << fu[48] | IF & fu[67]
+                 function Zs(...ss) {
+                   return Eb(ss[Qb[1]] = Qb[2], ss[Qb[2]] = (ss[Qb[6]] & Qb[78]) + (ss[Qb[0]] & Qb[78]), ss[Qb[31]] = (ss[Qb[6]] >> Qb[66]) + (ss[Qb[0]] >> Qb[66]) + (ss[Qb[2]] >> Qb[66])), ss[Qb[31]] << Qb[66] | ss[Qb[2]] & Qb[78]
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4346-L4350` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4560-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560-L4564) · [Before (L4346-L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4346-L4350)

```diff
-                 return eu(FF[fu[0]] = fu[1], FF[fu[12]] = fu[1], FF[fu[14]] = ""), FF[fu[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
-                   hex: function(FF) {
-                     return AF(function(FF) {
-                       return oF(SF(bF(FF), FF.length * fu[47]))
-                     }(iF(FF)))
+                 return ss = "", Ms = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604 … [truncated]
+                   hex: function(...ss) {
+                     return ss[Qb[1]] = Qb[0], bs(function(...ss) {
+                       return ss[Qb[1]] = Qb[0], zs(Gs(Fs(ss[Qb[6]]), ss[Qb[6]].length * Qb[67]))
+                     }(vs(ss[Qb[6]])))
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4353-L4355` → after: `L4567-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4567-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4567-L4569) · [Before (L4353-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4353-L4355)

```diff
-                   any: KF,
-                   hex_hmac: function(FF, cF) {
-                     return AF(sF(iF(FF), iF(cF)))
+                   any: as,
+                   hex_hmac: function(...ss) {
+                     return ss[Qb[1]] = Qb[2], bs(Ys(vs(ss[Qb[6]]), vs(ss[Qb[0]])))
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4358` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4572) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4358)

```diff
-                   any_hmac: KF
+                   any_hmac: as
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4360` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4574) · [Before (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4360)

```diff
-               }(), console.log(FF[fu[68]]))
+               }(), console.log(ss[Qb[31]]))
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4362-L4368` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4576) · [Before (L4362-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4362-L4368)

```diff
-             return "cCQ3cI" in Mu && cF(), fu[15]
-           }
-         },
-         MF = (...FF) => {
-           FF[fu[0]] = fu[2];
-           try {
-             return FF[fu[1]](), fu[44]
+             return "atVs3o" + Qb[141] in Wb && Ms(), ss[Qb[6]](), Qb[21]
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4578) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370)

```diff
-             return fu[40]
+             return Qb[19]
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4373-L4384` → after: `L4581-L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4581-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4581-L4592) · [Before (L4373-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373-L4384)

```diff
-         eF = (0, Zs[fu[17]])("a29qbzYzb25i"),
-         DF = (0, Zs[fu[69]])(fu[16]);
-       let LF = fu[16],
-         CF = fu[40],
-         xF = fu[40];
-       const aF = (0, Zs[fu[69]])(fu[16]);
-       let qF = fu[1];
-       const PF = (0, Zs[fu[69]])(fu[16]);
-       let TF = fu[1];
-       const dF = (0, Zs[fu[69]])(fu[16]);
-       let XF = fu[40],
-         yF = fu[40];
+         cs = (Qb[6], Na[Qb[7]])("a29qbzYzb25i"),
+         Ss = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let ps = Qb[4],
+         Hs = Qb[19],
+         Ks = Qb[19];
+       const ns = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let Is = Qb[6];
+       const ks = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let xs = Qb[6];
+       const Ls = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let Ts = Qb[19],
+         ls = Qb[19];
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4386-L4392` → after: `L4594-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4594-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4594-L4604) · [Before (L4386-L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4386-L4392)

```diff
-           if (cF[fu[0]] = fu[4], cF[fu[1]] === FF) {
-             function sF() {
-               ! function(...FF) {
-                 function cF(FF) {
-                   var cF, IF, KF, sF, AF = [];
-                   for (eu(cF = fu[1], IF = FF.length, KF = void 0, sF = void 0); cF < IF;) eu(KF = FF.charCodeAt(cF++), KF >= fu[70] && KF <= fu[71] && cF < IF ? ((sF = FF.charCodeAt(cF++)) & fu[101]) == fu[72] ? AF.push(((KF & fu[56]) << fu[64]) + (sF & fu[56]) + fu[73]) : (AF.p … [truncated]
-                   return AF
+           if (Ms[Qb[1]] = Qb[2], "mAb8TY" + Qb[133] in Wb && function(...ss) {
+               ss[Qb[1]] = Qb[6];
+               const Ms = require("big-integer");
+               Eb(ss[-Qb[18]] = class {
+                 static randomPrime(ss) {
+                   const qs = Ms.one.shiftLeft(ss - Qb[0]),
+                     Ps = Ms.one.shiftLeft(ss).prev();
+                   for (; Qb[21];) {
+                     let ss = Ms.randBetween(qs, Ps);
+                     if (ss.isProbablePrime(Qb[87])) return ss
+                   }
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4394-L4396` → after: `L4606-L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4606-L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4606-L4618) · [Before (L4394-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4394-L4396)

```diff
- 
-                 function IF(FF) {
-                   if (FF >= fu[70] && FF <= fu[74]) throw Error(fu[103] + fu[104] + fu[105] + FF.toString(fu[48]).toUpperCase() + " is not a scalar value")
+                 static generate(...ss) {
+                   ss[Qb[1]] = Qb[0];
+                   const qs = Ms(65537);
+                   let Ps, as;
+                   ss[-Qb[88]] = Qb[3];
+                   do {
+                     Eb(Ps = this.randomPrime(ss[Qb[6]] / Qb[2]), as = this.randomPrime(ss[Qb[6]] / Qb[2]), ss[-Qb[88]] = Ms.lcm(Ps.prev(), as.prev()))
+                   } while (Ms.gcd(qs, ss[-Qb[88]]).notEquals(Qb[0]) || Ps.minus(as).abs().shiftRight(ss[Qb[6]] / Qb[2] - 100).isZero());
+                   return {
+                     e: qs,
+                     n: Ps.multiply(as),
+                     d: qs.modInv(ss[-Qb[88]])
+                   }
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4398-L4400` → after: `L4620-L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4620-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4620-L4621) · [Before (L4398-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4398-L4400)

```diff
- 
-                 function KF(...cF) {
-                   return cF[fu[0]] = fu[4], FF[fu[12]](cF[fu[1]] >> cF[fu[2]] & fu[57] | fu[58])
+                 static encrypt(...ss) {
+                   return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[2]], ss[Qb[0]])
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4402-L4404` → after: `L4623-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4623-L4624) · [Before (L4402-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4402-L4404)

```diff
- 
-                 function sF(...cF) {
-                   return cF[fu[0]] = fu[2], (cF[fu[1]] & fu[106]) == fu[1] ? FF[fu[12]](cF[fu[1]]) : (cF[fu[2]] = "", (cF[fu[1]] & fu[107]) == fu[1] ? cF[fu[2]] = FF[fu[12]](cF[fu[1]] >> fu[41] & fu[75] | fu[53]) : (cF[fu[1]] & fu[109]) == fu[1] ? eu(IF(cF[fu[1]]), cF[fu[2]] = FF … [truncated]
+                 static decrypt(...ss) {
+                   return ss[Qb[1]] = Qb[5], Ms(ss[Qb[6]]).modPow(ss[Qb[0]], ss[Qb[2]])
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4406-L4410` → after: `L4626-L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4626-L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4626-L4629) · [Before (L4406-L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4406-L4410)

```diff
- 
-                 function AF(...cF) {
-                   if (cF[fu[0]] = fu[1], FF[fu[4]] >= FF[-fu[54]]) throw Error(fu[79]);
-                   if (eu(cF[fu[8]] = FF[fu[45]][FF[fu[4]]] & fu[60], FF[fu[4]]++), (cF[fu[8]] & fu[53]) == fu[58]) return cF[fu[8]] & fu[57];
-                   throw Error(fu[82])
+                 static encode(...ss) {
+                   ss[Qb[1]] = Qb[0];
+                   const qs = ss[Qb[6]].split("").map((ss => ss.charCodeAt())).join("");
+                   return Ms(qs)
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4413-L4419` → after: `L4650-L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4650-L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4650-L4651) · [Before (L4413-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4413-L4419)

```diff
-                 function uF(...cF) {
-                   if (eu(cF[fu[0]] = fu[1], cF[fu[80]] = fu[15], cF[fu[14]] = fu[15], cF[fu[4]] = fu[15], cF[fu[6]] = fu[15], cF[-fu[81]] = fu[15]), FF[fu[4]] > FF[-fu[54]]) throw Error(fu[79]);
-                   if (FF[fu[4]] == FF[-fu[54]]) return fu[40];
-                   if (eu(cF[fu[80]] = FF[fu[45]][FF[fu[4]]] & fu[60], FF[fu[4]]++), (cF[fu[80]] & fu[58]) == fu[1]) return cF[fu[80]];
-                   if ((cF[fu[80]] & fu[76]) == fu[53]) {
-                     if (eu(cF[fu[14]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[75]) << fu[41] | cF[fu[14]]), cF[-fu[81]] >= fu[58]) return cF[-fu[81]];
-                     throw Error(fu[82])
+                   function qs(...ss) {
+                     if (ss[Qb[1]] = Qb[0], ss[Qb[6]] >= Qb[44] && ss[Qb[6]] <= Qb[76]) throw Error(Qb[92] + Qb[93] + Qb[94] + ss[Qb[6]].toString(Qb[66]).toUpperCase() + (Qb[95] + Qb[96] + Qb[97] + Qb[98]))
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4421-L4423` → after: `L4653-L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4653-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4653-L4655) · [Before (L4421-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4421-L4423)

```diff
-                   if ((cF[fu[80]] & fu[77]) == fu[76]) {
-                     if (eu(cF[fu[14]] = AF(), cF[fu[4]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[52]) << fu[59] | cF[fu[14]] << fu[41] | cF[fu[4]]), cF[-fu[81]] >= fu[114]) return IF(cF[-fu[81]]), cF[-fu[81]];
-                     throw Error(fu[82])
+ 
+                   function Ps(...Ms) {
+                     return Ms[Qb[1]] = Qb[2], ss[Qb[0]](Ms[Qb[6]] >> Ms[Qb[0]] & Qb[47] | Qb[48])
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4425-L4454` → after: `L4657-L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4657-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4657-L4681) · [Before (L4425-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4425-L4454)

```diff
-                   if ((cF[fu[80]] & fu[115]) == fu[77] && (eu(cF[fu[14]] = AF(), cF[fu[4]] = AF(), cF[fu[6]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[38]) << fu[63] | cF[fu[14]] << fu[59] | cF[fu[4]] << fu[41] | cF[fu[6]]), cF[-fu[81]] >= fu[73] && cF[-fu[81]] <= fu[116])) return c … [truncated]
-                   throw Error(fu[117])
-                 }
-                 eu(FF[fu[0]] = fu[2], FF[fu[12]] = String.fromCharCode), eu(FF[fu[45]] = fu[15], FF[-fu[54]] = fu[15], FF[fu[4]] = fu[15]), eu(FF[fu[1]].version = fu[118], FF[fu[1]].encode = function(...FF) {
-                   for (eu(FF[fu[0]] = fu[2], FF[fu[12]] = cF(FF[fu[1]]), FF[fu[14]] = FF[fu[12]].length, FF[fu[8]] = -fu[2], FF[fu[45]] = fu[15], FF[fu[78]] = ""); ++FF[fu[8]] < FF[fu[14]];) eu(FF[fu[45]] = FF[fu[12]][FF[fu[8]]], FF[fu[78]] += sF(FF[fu[45]]));
-                   return FF[fu[78]]
-                 }, FF[fu[1]].decode = function(...IF) {
-                   for (eu(IF[fu[0]] = fu[2], FF[fu[45]] = cF(IF[fu[1]]), FF[-fu[54]] = FF[fu[45]].length, FF[fu[4]] = fu[1], IF[-fu[7]] = [], IF[fu[14]] = fu[15]);
-                     (IF[fu[14]] = uF()) !== fu[40];) IF[-fu[7]].push(IF[fu[14]]);
-                   return function(cF) {
-                     var IF, KF, sF, AF = cF.length;
-                     for (eu(IF = -fu[2], KF = void 0, sF = ""); ++IF < AF;)(KF = cF[IF]) > fu[67] && eu(KF -= fu[73], sF += FF[fu[12]](KF >>> fu[64] & fu[56] | fu[70]), KF = fu[72] | KF & fu[56]), sF += FF[fu[12]](KF);
-                     return sF
-                   }(IF[-fu[7]])
-                 })
-               }(typeof exports === fu[119] + fu[120] ? this.utf8 = {} : exports)
- ... (14 more removed lines; see GitHub link above)
+ 
+                   function as(...Ms) {
+                     return Ms[Qb[1]] = Qb[0], (Ms[Qb[6]] & Qb[99]) == Qb[6] ? ss[Qb[0]](Ms[Qb[6]]) : (Ms[Qb[11]] = "", (Ms[Qb[6]] & Qb[100]) == Qb[6] ? Ms[Qb[11]] = ss[Qb[0]](Ms[Qb[6]] >> Qb[33] & Qb[57] | Qb[52]) : (Ms[Qb[6]] & Qb[101]) == Qb[6] ? Eb(qs(Ms[Qb[6]]), Ms[Qb[11]] =  … [truncated]
+                   }
+ 
+                   function Ys(...Ms) {
+                     if (Ms[Qb[1]] = Qb[6], ss[-Qb[106]] >= ss[Qb[107]]) throw Error(Qb[53]);
+                     if (Eb(Ms[Qb[11]] = ss[Qb[72]][ss[-Qb[106]]] & Qb[54], ss[-Qb[106]]++), (Ms[Qb[11]] & Qb[52]) == Qb[48]) return Ms[Qb[11]] & Qb[47];
+                     throw Error(Qb[58])
+                   }
+ 
+                   function bs(...Ms) {
+                     if (Eb(Ms[Qb[1]] = Qb[6], Ms[Qb[11]] = Qb[3], Ms[Qb[31]] = Qb[3], Ms[Qb[2]] = Qb[3], Ms[Qb[110]] = Qb[3], Ms[Qb[74]] = Qb[3]), ss[-Qb[106]] > ss[Qb[107]]) throw Error(Qb[53]);
+                     if (ss[-Qb[106]] == ss[Qb[107]]) return Qb[19];
+                     if (Eb(Ms[Qb[11]] = ss[Qb[72]][ss[-Qb[106]]] & Qb[54], ss[-Qb[106]]++), (Ms[Qb[11]] & Qb[48]) == Qb[6]) return Ms[Qb[11]];
+                     if ((Ms[Qb[11]] & Qb[55]) == Qb[52]) {
+ ... (9 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4456-L4457` → after: `L4683-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4683-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4683-L4694) · [Before (L4456-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4456-L4457)

```diff
-                   return FF[fu[86]]
-                 }, console.log(FF[-fu[87]]))
+                   Eb(ss[Qb[1]] = Qb[0], ss[Qb[0]] = String.fromCharCode), Eb(ss[Qb[72]] = Qb[3], ss[Qb[107]] = Qb[3], ss[-Qb[106]] = Qb[3]), Eb(ss[Qb[6]].version = Qb[113], ss[Qb[6]].encode = function(...ss) {
+                     for (Eb(ss[Qb[1]] = Qb[0], ss[Qb[103]] = Ms(ss[Qb[6]]), ss[Qb[105]] = ss[Qb[103]].length, ss[Qb[5]] = -Qb[0], ss[Qb[72]] = Qb[3], ss[Qb[104]] = ""); ++ss[Qb[5]] < ss[Qb[105]];) Eb(ss[Qb[72]] = ss[Qb[103]][ss[Qb[5]]], ss[Qb[104]] += as(ss[Qb[72]]));
+                     return ss[Qb[104]]
+                   }, ss[Qb[6]].decode = function(...qs) {
+                     for (Eb(qs[Qb[1]] = Qb[0], ss[Qb[72]] = Ms(qs[Qb[6]]), ss[Qb[107]] = ss[Qb[72]].length, ss[-Qb[106]] = Qb[6], qs[Qb[11]] = [], qs[Qb[2]] = Qb[3]);
+                       (qs[Qb[2]] = bs()) !== Qb[19];) qs[Qb[11]].push(qs[Qb[2]]);
+                     return function(...Ms) {
+                       for (Eb(Ms[Qb[1]] = Qb[0], Ms[Qb[0]] = Ms[Qb[6]].length, Ms[Qb[31]] = -Qb[0], Ms[Qb[30]] = Qb[3], Ms[Qb[14]] = ""); ++Ms[Qb[31]] < Ms[Qb[0]];) Ms[Qb[30]] = Ms[Qb[6]][Ms[Qb[31]]], Ms[Qb[30]] > Qb[78] && Eb(Ms[Qb[30]] -= Qb[42], Ms[Qb[14]] += ss[Qb[0]](Ms[Qb[3 … [truncated]
+                       return Ms[Qb[14]]
+                     }(qs[Qb[11]])
+                   })
+                 }(typeof exports === Qb[114] + Qb[115] ? this.utf8 = {} : exports)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4459-L4460` → after: `L4696-L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4696-L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4696-L4697) · [Before (L4459-L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4459-L4460)

```diff
-               "zD1IWF" in Mu && AF(), CF = fu[44]
-             }
+               "eSem9M" + Qb[104] in Wb && as(), ps = typeof Ms[Qb[0]] === Qb[154] ? Ms[Qb[0]] : -Qb[0]
+             } else Hs = Qb[21];
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4463-L4464` → after: `L4700-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4700-L4701) · [Before (L4463-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4463-L4464)

```diff
-           const IF = DF[cF[fu[1]]];
-           if (!cF[fu[2]]) {
+           const qs = Ss[Ms[Qb[6]]];
+           if (!Ms[Qb[0]]) {
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4466-L4472` → after: `L4703-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4703-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4703-L4710) · [Before (L4466-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4466-L4472)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[12]] = function(...FF) {
-                 if (eu(FF[fu[0]] = fu[2], FF[fu[2]] = FF[fu[1]].length), FF[fu[2]] < fu[4]) return fu[1];
-                 if (eu(FF[fu[14]] = Math.max(...FF[fu[1]]), FF[fu[88]] = Math.min(...FF[fu[1]])), FF[fu[14]] === FF[fu[88]]) return fu[1];
-                 for (eu(FF[-fu[91]] = Array(FF[fu[2]] - fu[2]).fill(Number.MAX_SAFE_INTEGER), FF[-fu[92]] = Array(FF[fu[2]] - fu[2]).fill(Number.MIN_SAFE_INTEGER), FF[fu[41]] = Math.ceil((FF[fu[14]] - FF[fu[88]]) / (FF[fu[2]] - fu[2])), FF[fu[90]] = fu[1]), FF[-fu[89]] = fu[1]; F … [truncated]
-                 for (eu(FF[-fu[94]] = Number.MIN_SAFE_INTEGER, FF[fu[64]] = FF[fu[88]]), FF[fu[93]] = fu[1]; FF[fu[93]] < FF[fu[2]] - fu[2]; FF[fu[93]]++) FF[-fu[91]][FF[fu[93]]] === Number.MAX_SAFE_INTEGER && FF[-fu[92]][FF[fu[93]]] === Number.MIN_SAFE_INTEGER || eu(FF[-fu[94]]  … [truncated]
-                 return FF[-fu[94]] = Math.max(FF[-fu[94]], FF[fu[14]] - FF[fu[64]]), FF[-fu[94]]
-               }, console.log(FF[fu[12]]))
+               Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = function(ss) {
+                 var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs = ss.length;
+                 if (Xs < Qb[2]) return Qb[6];
+                 if (Eb(Ms = Math.max(...ss), qs = Math.min(...ss)), Ms === qs) return Qb[6];
+                 for (Eb(Ps = Array(Xs - Qb[0]).fill(Number.MAX_SAFE_INTEGER), as = Array(Xs - Qb[0]).fill(Number.MIN_SAFE_INTEGER), Ys = Math.ceil((Ms - qs) / (Xs - Qb[0])), bs = Qb[6]), gs = Qb[6]; gs < Xs; gs++) ss[gs] !== qs && ss[gs] !== Ms && Eb(bs = Math.floor((ss[gs] - qs) … [truncated]
+                 for (Eb(vs = Number.MIN_SAFE_INTEGER, Fs = qs), zs = Qb[6]; zs < Xs - Qb[0]; zs++) Ps[zs] === Number.MAX_SAFE_INTEGER && as[zs] === Number.MIN_SAFE_INTEGER || Eb(vs = Math.max(vs, Ps[zs] - Fs), Fs = as[zs]);
+                 return vs = Math.max(vs, Ms - Fs)
+               }, console.log(ss[Qb[11]]))
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4474-L4492` → after: `L4712-L4716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4712-L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4712-L4716) · [Before (L4474-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4474-L4492)

```diff
-             return "bYGnq1" in Mu && uF(), void(IF && (xF = fu[44]))
-           }
-           if (cF[fu[1]] !== eF) {
-             function iF(...FF) {
-               FF[fu[0]] = fu[1];
-               const cF = require("path"),
-                 {
-                   version: IF
-                 } = require("../../package"),
-                 {
-                   version: KF
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: sF
-                 } = require("@redacted/components/package"),
-                 {
- ... (3 more removed lines; see GitHub link above)
+             if ("aP1lg7" + Qb[126] in Wb && Ys(), qs) {
+               function bs(...ss) {
+                 ss[Qb[1]] = Qb[6]
+               }
+               "hDKFm5" + Qb[124] in Wb && bs(), Ks = Qb[21]
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4494` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4718) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4494)

```diff
-             return "XiYiLT" + fu[95] in Mu && iF(), void(DF[cF[fu[1]]] = cF[fu[2]])
+             return
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4496-L4497` → after: `L4720-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4720-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4720-L4722) · [Before (L4496-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4496-L4497)

```diff
-           DF[cF[fu[1]]] = fu[44];
-           const KF = typeof cF[fu[2]] === fu[31] ? cF[fu[2]] : "" + cF[fu[2]];
+           if (Ms[Qb[6]] !== cs) return void(Ss[Ms[Qb[6]]] = Ms[Qb[0]]);
+           Ss[Ms[Qb[6]]] = Qb[21];
+           const Ps = typeof Ms[Qb[0]] === Qb[22] ? Ms[Qb[0]] : "" + Ms[Qb[0]];
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4500` → after: `L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4725) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4500)

```diff
-               FF[fu[0]] = fu[1]
+               ss[Qb[1]] = Qb[6]
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4502` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4727) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4502)

```diff
-             "p5Ct9R" in Mu && bF()
+             "Cx_UTl" in Wb && gs()
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4504` → after: `L4729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4729) · [Before (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4504)

```diff
-             if ((0, iu[fu[136]])(KF)) {
+             if ((Qb[6], gb[Qb[7]])(Ps)) {
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4506-L4551` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4731) · [Before (L4506-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4506-L4551)

```diff
-                 FF[fu[0]] = fu[1];
-                 const cF = require("big-integer");
-                 eu(FF[fu[91]] = class {
-                   static randomPrime(...FF) {
-                     FF[fu[0]] = fu[2];
-                     const IF = cF.one.shiftLeft(FF[fu[1]] - fu[2]),
-                       KF = cF.one.shiftLeft(FF[fu[1]]).prev();
-                     for (; fu[44];) {
-                       let FF = cF.randBetween(IF, KF);
-                       if (FF.isProbablePrime(fu[99])) return FF
-                     }
-                   }
-                   static generate(FF) {
-                     const IF = cF(65537);
-                     let KF, sF, AF;
-                     do {
- ... (30 more removed lines; see GitHub link above)
+                 Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[Qb[31]] = Qb[119] + Qb[120] + Qb[121] + Qb[122], ss[Qb[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))]( … [truncated]
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4553` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733) · [Before (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4553)

```diff
-               return "KnFhhi" in Mu && oF(), void(yF = fu[44])
+               return "FJEvUnW" in Wb && vs(), void(ls = Qb[21])
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4555-L4578` → after: `L4735-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4735-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4735-L4759) · [Before (L4555-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4555-L4578)

```diff
-             if ((0, iu.A)(KF))
-               if (qF < 8) {
-                 function rF() {
-                   console.log((function(...FF) {
-                     for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = fu[1], FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[1], FF[fu[37]] = fu[1], FF[fu[10]] = FF[fu[1]].length), FF[-fu[100]] = fu[1]; FF[-fu[100]] < FF[fu[10]]; FF[-fu[100]]++) {
-                       for (eu(FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[2]), FF[fu[47]] = FF[-fu[100]] + fu[2]; FF[fu[47]] < FF[fu[10]]; FF[fu[47]]++) FF[fu[1]][FF[-fu[100]]].x !== FF[fu[1]][FF[fu[47]]].x || FF[fu[1]][FF[-fu[100]]].y !== FF[fu[1]][FF[fu[47]]].y ? (FF[fu … [truncated]
-                       eu(FF[fu[8]] += FF[fu[45]], FF[fu[2]] = Math.max(FF[fu[2]], FF[fu[8]]))
-                     }
-                     return FF[fu[2]]
-                   }))
-                 }
-                 "L0LyQyK" in Mu && rF(), eu(dF[KF] = fu[44], aF[qF++] = KF, XF ||= (0, iu[fu[17]])(KF))
-               } else {
-                 function GF() {
-                   console.log((function(...FF) {
-                     for (eu(FF[fu[0]] = fu[2], FF[-fu[78]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[89]] = fu[1], FF[fu[45]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[9]] = fu[1]; FF[fu[9]] < FF[-fu[78]]; FF[fu[9]]++)
- ... (8 more removed lines; see GitHub link above)
+             if ((Qb[6], gb[Qb[124]])(Ps)) {
+               function Fs(...ss) {
+                 Eb(ss[Qb[1]] = Qb[6], ss[Qb[34]] = function(...Ms) {
+                   return Eb(Ms[Qb[1]] = Qb[5], Ms[-Qb[125]] = {}), Ms[Qb[2]].length !== Ms[Qb[6]].length + Ms[Qb[0]].length ? Qb[19] : ss[Qb[0]](Ms[Qb[6]], Ms[Qb[0]], Ms[Qb[2]], Qb[6], Qb[6], Qb[6], Ms[-Qb[125]])
+                 }, ss[Qb[0]] = function(...Ms) {
+                   return Eb(Ms[Qb[1]] = Qb[62], Ms[Qb[11]] = Qb[19]), Ms[Qb[65]] >= Ms[Qb[2]].length ? Qb[21] : Ms[Qb[33]]["" + Ms[Qb[5]] + Ms[Qb[39]] + Ms[Qb[65]]] !== Qb[3] ? Ms[Qb[33]]["" + Ms[Qb[5]] + Ms[Qb[39]] + Ms[Qb[65]]] : (Ms[Qb[2]][Ms[Qb[65]]] === Ms[Qb[6]][Ms[Qb[5]]]  … [truncated]
+                 }, console.log(ss[Qb[34]]))
+               }
+               "XO2KHu" in Wb && Fs(), Is < 8 ? Eb(Ls[Ps] = Qb[21], ns[Is++] = Ps, Ts ||= (Qb[6], gb[Qb[126]])(Ps)) : !Ts && (Qb[6], gb[Qb[126]])(Ps) && Eb(Ls[Ps] = Qb[21], ns[8 - Qb[0]] = Ps, Ts = Qb[21])
+             } else {
+               function zs(...ss) {
+                 function Ms() {}
+                 ss[Qb[1]] = Qb[6], Eb(ss[-Qb[127]] = function(...ss) {
+                   for (Eb(ss[Qb[1]] = Qb[2], ss[Qb[11]] = Qb[6], ss[Qb[5]] = Qb[6], ss[Qb[30]] = new Ms(Qb[6]), ss[Qb[72]] = ss[Qb[30]], ss[Qb[104]] = ss[Qb[6]], ss[Qb[56]] = ss[Qb[0]]); ss[Qb[104]] !== Qb[4] || ss[Qb[56]] !== Qb[4];) Eb(ss[Qb[5]] = (ss[Qb[104]] ? ss[Qb[104]].val … [truncated]
+                   return ss[Qb[11]] && (ss[Qb[72]].next = new Ms(ss[Qb[11]])), ss[Qb[30]].next
+                 }, console.log(ss[-Qb[127]]))
+ ... (9 more added lines; see GitHub link above)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4580-L4640` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4761) · [Before (L4580-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4580-L4640)

```diff
-                     return FF[fu[4]]
-                   }))
-                 }
-                 if ("mmtxQC" + fu[17] in Mu && GF(), !XF && (0, iu[fu[17]])(KF)) {
-                   function kF() {
-                     ! function(...FF) {
-                       function cF(FF) {
-                         var cF, IF, KF, sF, AF = [];
-                         for (eu(cF = fu[1], IF = FF.length, KF = void 0, sF = void 0); cF < IF;) eu(KF = FF.charCodeAt(cF++), KF >= fu[70] && KF <= fu[71] && cF < IF ? ((sF = FF.charCodeAt(cF++)) & fu[101]) == fu[72] ? AF.push(((KF & fu[56]) << fu[64]) + (sF & fu[56]) + fu[73]) : … [truncated]
-                         return AF
-                       }
- 
-                       function IF(...FF) {
-                         if (FF[fu[0]] = fu[2], FF[fu[1]] >= fu[70] && FF[fu[1]] <= fu[74]) throw Error(fu[103] + fu[104] + fu[105] + FF[fu[1]].toString(fu[48]).toUpperCase() + " is not a scalar valu" + fu[9])
-                       }
- 
- ... (45 more removed lines; see GitHub link above)
+                   }, console.log(ss[Qb[31]]))
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4643` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4765) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4643)

```diff
-             else TF < 4 && eu(dF[KF] = fu[44], PF[TF++] = KF)
+             }
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4646` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4768) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4646)

```diff
-         HF = (0, ou[fu[161]])(FF),
+         fs = (Qb[6], Fb[Qb[20]])(ss),
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4649` → after: `L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4771) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649)

```diff
-             return sF[FF]
+             return as[ss]
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4651` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4651)

```diff
-             return fu[15]
+             return Qb[3]
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4655-L4656` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4777-L4778) · [Before (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4655-L4656)

```diff
-           sF[FF] = lF
-         })), typeof OF === fu[121] + fu[122]) {
+           as[ss] = As
+         })), typeof Rs === Qb[130] + Qb[131]) {
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4665` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4787) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4665)

```diff
-           for (const IF in cF)(0, Zs[fu[123]])(Zs[fu[132]], cF, [IF]) && IF !== FF && lF(IF, cF[IF])
+           for (const qs in Ms)(Qb[6], Na[Qb[132]])(Na[Qb[133]], Ms, [qs]) && qs !== ss && As(qs, Ms[qs])
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4668-L4672` → after: `L4790-L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4790-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4790-L4798) · [Before (L4668-L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4668-L4672)

```diff
-       const UF = HF ? fu[4] : fu[2];
-       let hF = fu[40];
-       const mF = (...cF) => (cF[fu[0]] = fu[1], CF ? fu[44] : (eu(cF[fu[124]] = fu[40], hF = !MF((() => {
-           cF[fu[124]] = sF[FF] !== lF
-         }))), cF[fu[124]])),
+       const ys = fs ? Qb[2] : Qb[0];
+       let Cs = Qb[19];
+       const es = () => {
+           if (Hs) return Qb[21];
+           let Ms = Qb[19];
+           return Cs = !Es((() => {
+             Ms = as[ss] !== As
+           })), Ms
+         },
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4674-L4676` → after: `L4800-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4800-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4800-L4802) · [Before (L4674-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4674-L4676)

```diff
-           cF[fu[0]] = fu[1];
-           const IF = (0, Zs.P)(sF, FF);
-           return (IF === fu[16] || void 0 === IF ? void 0 : IF.configurable) !== fu[40] || typeof IF[fu[148]] !== fu[121] + fu[122] || LF !== UF
+           Ms[Qb[1]] = Qb[6];
+           const qs = (Qb[6], Na.O)(as, ss);
+           return (qs === Qb[4] || qs === void Qb[6] ? void Qb[6] : qs.configurable) !== Qb[19] || typeof qs[Qb[157]] !== Qb[130] + Qb[131] || ps !== ys
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4681` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4807) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4681)

```diff
-             return navigator[fu[142] + "tSub"]
+             return navigator[Qb[151] + "tSub"]
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4688-L4692` → after: `L4814-L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4814-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4814-L4818) · [Before (L4688-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4688-L4692)

```diff
-         EF = wF === fu[16] ? ((...FF) => {
-           FF[fu[0]] = fu[1];
-           const cF = fu[13];
-           eu(FF[fu[12]] = fu[40], FF[-fu[77]] = cF - fu[2]);
-           const IF = TextDecoder[fu[125] + fu[126]][fu[127]],
+         rs = ws === Qb[4] ? ((...ss) => {
+           ss[Qb[1]] = Qb[6];
+           const Ms = Qb[116];
+           Eb(ss[Qb[135]] = Qb[19], ss[-Qb[134]] = Ms - Qb[0]);
+           const qs = TextDecoder[Qb[136] + Qb[137]][Qb[138]],
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4694-L4696` → after: `L4820-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4820-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4820-L4822) · [Before (L4694-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4694-L4696)

```diff
-               FF[-fu[77]]++, FF[-fu[77]] === cF && (zu((() => QF(fu[40], fu[44]))) && (FF[fu[12]] = fu[44]), FF[-fu[77]] = fu[1]);
-               for (var KF = arguments[fu[0]], sF = new Array(KF), AF = fu[1]; AF < KF; AF++) sF[AF] = arguments[AF];
-               return (0, Zs[fu[123]])(IF, this, sF)
+               ss[-Qb[134]]++, ss[-Qb[134]] === Ms && (Ob((() => os(Qb[19], Qb[21]))) && (ss[Qb[135]] = Qb[21]), ss[-Qb[134]] = Qb[6]);
+               for (var Ps = arguments[Qb[1]], as = new Array(Ps), Ys = Qb[6]; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
+               return (Qb[6], Na[Qb[132]])(qs, this, as)
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4699-L4717` → after: `L4825-L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4825-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4825-L4839) · [Before (L4699-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699-L4717)

```diff
-             TextDecoder[fu[125] + fu[126]][fu[127]] = KF
-           })), () => FF[fu[12]] ? fu[4] : Ju((() => TextDecoder[fu[125] + fu[126]][fu[127]] !== KF ? fu[41] : fu[1]))
-         })() : () => Ju((() => wF[fu[140] + fu[141]]())),
-         gF = (0, FI[fu[69]])(),
-         WF = (0, Zs[fu[69]])(fu[16]),
-         vF = (0, Zs[fu[69]])(fu[16]);
-       let Fc = fu[1],
-         cc = fu[1],
-         Ic = fu[1];
-       const Kc = (0, Zs[fu[69]])(fu[16]),
-         sc = (0, Zs[fu[69]])(fu[16]);
-       let Ac = fu[16],
-         uc = (0, Zs[fu[69]])(fu[16]);
-       const ic = (...FF) => {
-           eu(FF[fu[0]] = fu[4], WF[Fc] = FF[fu[1]], vF[Fc] = FF[fu[2]], Fc++)
-         },
- ... (3 more removed lines; see GitHub link above)
+             TextDecoder[Qb[136] + Qb[137]][Qb[138]] = Ps
+           })), () => ss[Qb[135]] ? Qb[2] : ib((() => TextDecoder[Qb[136] + Qb[137]][Qb[138]] !== Ps ? Qb[33] : Qb[6]))
+         })() : () => ib((() => ws[Qb[149] + Qb[150]]())),
+         ms = (Qb[6], qq[Qb[86]])(),
+         sM = (Qb[6], Na[Qb[86]])(Qb[4]),
+         MM = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let qM = Qb[6],
+         PM = Qb[6],
+         aM = Qb[6];
+       const YM = (Qb[6], Na[Qb[86]])(Qb[4]),
+         bM = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let gM = Qb[4],
+         vM = (Qb[6], Na[Qb[86]])(Qb[4]);
+       const FM = (ss, Ms) => {
+           Eb(sM[qM] = ss, MM[qM] = Ms, qM++)
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4719-L4720` → after: `L4841-L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4841-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841-L4843) · [Before (L4719-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4719-L4720)

```diff
-         oc = (0, Zs[fu[17]])("d2lvNjQz"),
-         rc = (0, Zs[fu[17]])("amtsa2plZndu"),
+         zM = (...ss) => (Eb(ss[Qb[1]] = Qb[0], ss[Qb[11]] = Qb[3]), (ss[Qb[11]] = (MM[ss[Qb[6]]] ? bM : YM)[sM[ss[Qb[6]]]]) !== Qb[4] && ss[Qb[11]] !== void Qb[6] ? ss[Qb[11]] : -Qb[0]),
+         XM = (Qb[6], Na[Qb[7]])("d2lvNjQz"),
+         dM = (Qb[6], Na[Qb[7]])("amtsa2plZndu"),
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4722-L4724` → after: `L4845-L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4845-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4845-L4847) · [Before (L4722-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4722-L4724)

```diff
-           [(0, Zs[fu[17]])("aW9qZndlODNq"), "2"],
-           [(0, Zs[fu[17]])("a3Bq"), "4"],
-           [(0, Zs[fu[17]])("dXJocmZm"), "5"]
+           [(Qb[6], Na[Qb[7]])("aW9qZndlODNq"), "2"],
+           [(Qb[6], Na[Qb[7]])("a3Bq"), "4"],
+           [(Qb[6], Na[Qb[7]])("dXJocmZm"), "5"]
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4727-L4728` → after: `L4850-L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850-L4851) · [Before (L4727-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4727-L4728)

```diff
-           [(0, Zs[fu[17]])(fu[129] + fu[128]), fu[154]],
-           [(0, Zs[fu[17]])(fu[129] + "w="), fu[69]]
+           [(Qb[6], Na[Qb[7]])(Qb[140] + Qb[139]), Qb[126]],
+           [(Qb[6], Na[Qb[7]])(Qb[140] + "w="), Qb[86]]
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4730-L4732` → after: `L4853-L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4853-L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4853-L4855) · [Before (L4730-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4730-L4732)

```diff
-         Qc = (0, Zs[fu[17]])("eTR5bnM="),
-         Yc = (0, Zs[fu[17]])("aHRleWpldA=="),
-         zc = (0, Zs[fu[17]])("c2RmbGpneGxmY2pr"),
+         OM = (Qb[6], Na[Qb[7]])("eTR5bnM="),
+         JM = (Qb[6], Na[Qb[7]])("aHRleWpldA=="),
+         iM = (Qb[6], Na[Qb[7]])("c2RmbGpneGxmY2pr"),
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734-L4738` → after: `L4857-L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4857-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4857-L4861) · [Before (L4734-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4734-L4738)

```diff
-           [(0, Zs[fu[17]])("a3NhZmR1"), fu[131]],
-           [(0, Zs[fu[17]])("ZGZnYWFzZGFz"), fu[17]],
-           [zc, fu[130]],
-           [(0, Zs[fu[17]])("bGFzZWRraGFz"), fu[152]],
-           [(0, Zs[fu[17]])("cW16ZjhrM24="), fu[12]]
+           [(Qb[6], Na[Qb[7]])("a3NhZmR1"), Qb[141]],
+           [(Qb[6], Na[Qb[7]])("ZGZnYWFzZGFz"), Qb[7]],
+           [iM, Qb[142]],
+           [(Qb[6], Na[Qb[7]])("bGFzZWRraGFz"), Qb[124]],
+           [(Qb[6], Na[Qb[7]])("cW16ZjhrM24="), Qb[11]]
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4741-L4743` → after: `L4864-L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4864-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864-L4866) · [Before (L4741-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4741-L4743)

```diff
-           [Qc, fu[143]],
-           [Yc, fu[149]],
-           [(0, Zs[fu[17]])("bmI3ZnEy"), fu[14]]
+           [OM, Qb[158]],
+           [JM, Qb[159]],
+           [(Qb[6], Na[Qb[7]])("bmI3ZnEy"), Qb[31]]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4745-L4746` → after: `L4868-L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4868-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4868-L4869) · [Before (L4745-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4745-L4746)

```diff
-         Sc = (0, Zs[fu[17]])("bGtxM20="),
-         Vc = (0, Zs[fu[17]])("bWtxN3" + fu[128]),
+         GM = (Qb[6], Na[Qb[7]])("bGtxM20="),
+         ZM = (Qb[6], Na[Qb[7]])("bWtxN3" + Qb[139]),
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4749` → after: `L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4749)

```diff
-           FF[fu[0]] = fu[1];
+           ss[Qb[1]] = Qb[6];
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4751` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4874) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4751)

```diff
-             return FF[fu[12]] = fu[15], (FF[fu[12]] = sF[(0, Zs[fu[17]])("V2ViU29ja2V0")]) === fu[16] || void 0 === FF[fu[12]] ? void 0 : FF[fu[12]][fu[125] + fu[126]]
+             return ss[Qb[85]] = Qb[3], (ss[Qb[85]] = as[(Qb[6], Na[Qb[7]])("V2ViU29ja2V0")]) === Qb[4] || ss[Qb[85]] === void Qb[6] ? void Qb[6] : ss[Qb[85]][Qb[136] + Qb[137]]
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4753` → after: `L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4876) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4753)

```diff
-             return fu[15]
+             return Qb[3]
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4756-L4760` → after: `L4879-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4879-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879-L4882) · [Before (L4756-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4756-L4760)

```diff
-         pc = ["send", "close", "addEventListener", "removeEventListener", fu[135] + fu[134] + fu[130]],
-         fc = ["onmessage", "onopen", "onclos" + fu[9], "onerro" + fu[131]];
-       let Mc = fu[40];
-       const ec = (...FF) => {
-           FF[fu[0]] = fu[1];
+         WM = ["send", "close", "addEventListener", "removeEventListener", Qb[145] + Qb[144] + Qb[142]],
+         EM = ["onmessage", "onopen", "onclos" + Qb[104], "onerro" + Qb[141]];
+       let cM = Qb[19];
+       const SM = () => {
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4762-L4768` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4884-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4884-L4890) · [Before (L4762-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4762-L4768)

```diff
-           IF === fu[16] || Mc || (Mc = tF((() => {
-             if (Rc !== fu[15] && (0, Zs[fu[34]])(IF) !== Rc) return fu[44];
-             for (let FF = fu[1]; FF < pc[fu[0]]; FF++)
-               if ((0, Zs[fu[123]])(Zs[fu[132]], IF, [pc[FF]])) return fu[44];
-             for (let FF = fu[1]; FF < fc[fu[0]]; FF++)
-               if (IF[fc[FF]] !== fu[16] && IF[fc[FF]] !== fu[15]) return fu[44];
-             return fu[40]
+           ss === Qb[4] || cM || (cM = Zs((() => {
+             if (QM !== Qb[3] && (Qb[6], Na.Q)(ss) !== QM) return Qb[21];
+             for (let Ms = Qb[6]; Ms < WM[Qb[1]]; Ms++)
+               if ((Qb[6], Na[Qb[132]])(Na[Qb[133]], ss, [WM[Ms]])) return Qb[21];
+             for (let Ms = Qb[6]; Ms < EM[Qb[1]]; Ms++)
+               if (ss[EM[Ms]] !== Qb[4] && ss[EM[Ms]] !== Qb[3]) return Qb[21];
+             return Qb[19]
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4771-L4779` → after: `L4893-L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4893-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4893-L4901) · [Before (L4771-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4771-L4779)

```diff
-         Dc = (0, Zs[fu[17]])("RXZlbnQ=");
-       let Lc = XI[fu[133]][fu[158]],
-         Cc = fu[1];
-       const xc = () => Cc++ === fu[37] ? (Cc = fu[1], QF(fu[40]) ? XI[fu[23]].CheckFuncHit : fu[1]) : fu[1],
-         ac = (0, Zs[fu[69]])(fu[16]),
-         qc = KF[fu[0]];
-       for (let bF = fu[1]; bF < qc; bF++) {
-         const FF = (0, Zs[fu[123]])(Zs.hb, KF, [bF]);
-         ac[bF] = FF >= 99 && FF <= 122 ? FF : fu[1]
+         pM = (Qb[6], Na[Qb[7]])("RXZlbnQ=");
+       let HM = lq[Qb[143]][Qb[166]],
+         KM = Qb[6];
+       const nM = () => KM++ === Qb[65] ? (KM = Qb[6], os(Qb[19]) ? lq[Qb[156]].CheckFuncHit : Qb[6]) : Qb[6],
+         IM = (Qb[6], Na[Qb[86]])(Qb[4]),
+         kM = Ps[Qb[1]];
+       for (let vs = Qb[6]; vs < kM; vs++) {
+         const ss = (Qb[6], Na[Qb[132]])(Na.ib, Ps, [vs]);
+         IM[vs] = ss >= Qb[49] && ss <= 122 ? ss : Qb[6]
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4781-L4782` → after: `L4903-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4903-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4903-L4904) · [Before (L4781-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4781-L4782)

```diff
-       const Pc = (FF, cF) => {
-           return typeof FF === fu[121] + fu[122] && (0, Zs[fu[123]])(Zs._, cF, [(IF = FF, (0, Zs.l)(Zs.B, IF, []))]) !== fu[16];
+       const xM = (...ss) => {
+           return ss[Qb[1]] = Qb[2], typeof ss[Qb[6]] === Qb[130] + Qb[131] && (Qb[6], Na[Qb[132]])(Na.X, ss[Qb[0]], [(Ms = ss[Qb[6]], (0, Na.n)(Na.A, Ms, []))]) !== Qb[4];
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4788-L4790` → after: `L4910-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4910-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4910-L4912) · [Before (L4788-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4788-L4790)

```diff
-           [tu["Dispat" + fu[134] + fu[130]], () => !Pc(EventTarget[fu[125] + fu[126]][fu[135] + fu[134] + fu[130]], Tc)],
-           [tu.PerformanceNow, () => !Pc(performance[fu[137]], dc)],
-           [tu["DateNo" + fu[136]], () => !Pc(Date[fu[137]], dc)]
+           [Gb["Dispat" + Qb[144] + Qb[142]], () => !xM(EventTarget[Qb[136] + Qb[137]][Qb[145] + Qb[144] + Qb[142]], LM)],
+           [Gb.PerformanceNow, () => !xM(performance[Qb[147]], TM)],
+           [Gb["DateNo" + Qb[146]], () => !xM(Date[Qb[147]], TM)]
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4792-L4793` → after: `L4914-L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4914-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4914-L4915) · [Before (L4792-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4792-L4793)

```diff
-         yc = (0, Zs[fu[69]])(fu[16]);
-       let Hc = fu[1];
+         AM = (Qb[6], Na[Qb[86]])(Qb[4]);
+       let RM = Qb[6];
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4796-L4798` → after: `L4918-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4918-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918-L4920) · [Before (L4796-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4796-L4798)

```diff
-           eu(FF[fu[0]] = fu[1], FF[-fu[139]] = fu[16]);
-           const cF = zu((() => (FF[-fu[139]] = kF(fu[44]), FF[-fu[139]] !== fu[16])));
-           return FF[-fu[139]] !== fu[16] && YF === fu[16] && (YF = (0, Qu.x)(FF[-fu[139]][fu[32]], FF[-fu[139]][fu[33]])), cF
+           Eb(ss[Qb[1]] = Qb[6], ss[Qb[11]] = Qb[4]);
+           const Ms = Ob((() => (ss[Qb[11]] = ds(Qb[21]), ss[Qb[11]] !== Qb[4])));
+           return ss[Qb[11]] !== Qb[4] && Bs === Qb[4] && (Bs = (Qb[6], ob[Qb[165]])(ss[Qb[11]][Qb[23]], ss[Qb[11]][Qb[24]])), Ms
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4800-L4801` → after: `L4922-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4922-L4923) · [Before (L4800-L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4800-L4801)

```diff
-         [fu[140] + fu[141]]: (...FF) => {
-           FF[fu[0]] = fu[1];
+         [Qb[149] + Qb[150]]: (...ss) => {
+           ss[Qb[1]] = Qb[6];
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4803-L4806` → after: `L4925-L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4925-L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4925-L4928) · [Before (L4803-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4803-L4806)

```diff
-           if (cF === fu[4]) return fu[4];
-           if (DF[oc]) return fu[6];
-           const IF = Ju((() => sF[rc] ? fu[21] : fu[1]));
-           return IF !== fu[1] ? IF === fu[21] ? fu[21] : fu[1] : cF === Bu ? fu[1] : cF === fu[41] ? fu[41] : (pF(), KF = Function[fu[125] + fu[126]], AF = fu[147], uF = (...FF) => (FF[fu[0]] = fu[2], FF[fu[1]].writable !== fu[44]), zu((() => {
+           if (Ms === Qb[2]) return Qb[2];
+           if (Ss[XM]) return Qb[5];
+           const qs = ib((() => as[dM] ? Qb[39] : Qb[6]));
+           return qs !== Qb[6] ? qs === Qb[39] ? Qb[39] : Qb[6] : Ms === Jb ? Qb[6] : Ms === Qb[33] ? Qb[33] : (Qs(), Ps = Function[Qb[136] + Qb[137]], Ys = Qb[155], bs = (...ss) => (ss[Qb[1]] = Qb[0], ss[Qb[6]].writable !== Qb[21]), Ob((() => {
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4809` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4931) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4809)

```diff
-           })) ? fu[38] : fu[1]);
+           })) ? Qb[62] : Qb[6]);
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4813-L4814` → after: `L4935-L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4935-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4935-L4936) · [Before (L4813-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4813-L4814)

```diff
-         [fu[142] + "tSubChanged"]: () => {
-           if (NF === ZF || hF) return fu[40];
+         [Qb[151] + "tSubChanged"]: () => {
+           if (Vs === Ns || Cs) return Qb[19];
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4818-L4822` → after: `L4940-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4940-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4940-L4944) · [Before (L4818-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818-L4822)

```diff
-         nu: (...FF) => {
-           eu(FF[fu[0]] = fu[1], FF[-fu[138]] = qc);
-           for (let cF = fu[1]; cF < Xc[fu[0]] + Hc; cF++) {
-             const IF = cF < Xc[fu[0]] ? Xc[cF] : yc[cF - Xc[fu[0]]];
-             IF[fu[1]] < FF[-fu[138]] && tF(IF[fu[2]]) && (FF[-fu[138]] = IF[fu[1]])
+         fb: (...ss) => {
+           Eb(ss[Qb[1]] = Qb[6], ss[-Qb[148]] = kM);
+           for (let Ms = Qb[6]; Ms < lM[Qb[1]] + RM; Ms++) {
+             const qs = Ms < lM[Qb[1]] ? lM[Ms] : AM[Ms - lM[Qb[1]]];
+             qs[Qb[6]] < ss[-Qb[148]] && Zs(qs[Qb[0]]) && (ss[-Qb[148]] = qs[Qb[6]])
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4824` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946) · [Before (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4824)

```diff
-           return FF[-fu[138]] < qc ? ac[FF[-fu[138]]] : fu[1]
+           return ss[-Qb[148]] < kM ? IM[ss[-Qb[148]]] : Qb[6]
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4826-L4830` → after: `L4948-L4952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4948-L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4948-L4952) · [Before (L4826-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4826-L4830)

```diff
-         Ju: () => gF ? FI[fu[143]] : fu[47],
-         [fu[144] + fu[145] + "Subs"]: (...FF) => {
-           FF[fu[0]] = fu[1];
-           const cF = bF[fu[150]].PJ[fu[144] + fu[145]];
-           return typeof cF === fu[146] && cF > fu[1] ? cF > fu[67] ? fu[67] : cF : fu[1]
+         ob: () => ms ? qq[Qb[146]] : Qb[67],
+         [Qb[152] + Qb[153] + "Subs"]: (...ss) => {
+           ss[Qb[1]] = Qb[6];
+           const Ms = vs[Qb[163]].zD[Qb[152] + Qb[153]];
+           return typeof Ms === Qb[154] && Ms > Qb[6] ? Ms > Qb[78] ? Qb[78] : Ms : Qb[6]
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4832-L4839` → after: `L4954-L4961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4954-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4954-L4961) · [Before (L4832-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4832-L4839)

```diff
-         ["getCom" + fu[164]]: (...FF) => {
-           eu(FF[fu[0]] = fu[1], FF[-fu[157]] = fu[15], Fc = fu[1]);
-           for (let IF = fu[1]; IF < qF; IF++) ic(aF[IF], fu[44]);
-           for (let IF = fu[1]; IF < Gc[fu[0]]; IF++) DF[Gc[IF][fu[1]]] && ic(Gc[IF][fu[2]], fu[44]);
-           const cF = Ju((() => Yu(atob[fu[147]](), rF) ? fu[1] : fu[2]));
-           cF === fu[2] && ic(fu[23], fu[44]), pF();
-           const KF = cF === Bu ? Bu : Ju(((...FF) => {
-             FF[fu[0]] = fu[1];
+         ["getCom" + Qb[172]]: () => {
+           var ss;
+           qM = Qb[6];
+           for (let qs = Qb[6]; qs < Is; qs++) FM(ns[qs], Qb[21]);
+           for (let qs = Qb[6]; qs < oM[Qb[1]]; qs++) Ss[oM[qs][Qb[6]]] && FM(oM[qs][Qb[0]], Qb[21]);
+           const Ms = ib((() => Bb(atob[Qb[155]](), zs) ? Qb[6] : Qb[0]));
+           Ms === Qb[0] && FM(Qb[156], Qb[21]), Qs();
+           const Ps = Ms === Jb ? Jb : ib((() => {
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4841` → after: `L4963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963) · [Before (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841)

```diff
-             return cF === fu[15] ? Bu : cF[fu[148]] !== fu[15] ? fu[2] : fu[1]
+             return ss === Qb[3] ? Jb : ss[Qb[157]] !== Qb[3] ? Qb[0] : Qb[6]
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843-L4845` → after: `L4965-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965-L4967) · [Before (L4843-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843-L4845)

```diff
-           KF === fu[2] && ic(fu[10], fu[44]);
-           const sF = KF === Bu;
-           for (let IF = fu[1]; IF < kc[fu[0]] && !sF; IF++) DF[kc[IF][fu[1]]] && ic(kc[IF][fu[2]], fu[44]);
+           Ps === Qb[0] && FM(Qb[56], Qb[21]);
+           const as = Ps === Jb;
+           for (let qs = Qb[6]; qs < BM[Qb[1]] && !as; qs++) Ss[BM[qs][Qb[6]]] && FM(BM[qs][Qb[0]], Qb[21]);
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4847-L4848` → after: `L4969-L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969-L4971) · [Before (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4847-L4848)

```diff
-           FF[fu[14]] = fu[16], qF === fu[1] && (TF > fu[1] ? FF[fu[14]] = PF[fu[1]] : yF ? FF[fu[14]] = "fp" : AF || (FF[fu[14]] = DF[Qc] ? fu[143] : DF[Yc] ? fu[149] : fu[16]));
-           for (let IF = fu[1]; IF < Bc[fu[0]] && !sF; IF++) DF[Bc[IF][fu[1]]] && ic(Bc[IF][fu[2]], fu[44]);
+           let bs = Qb[4];
+           Is === Qb[6] && (xs > Qb[6] ? bs = ks[Qb[6]] : ls ? bs = "fp" : Ys || (bs = Ss[OM] ? Qb[158] : Ss[JM] ? Qb[159] : Qb[4]));
+           for (let qs = Qb[6]; qs < DM[Qb[1]] && !as; qs++) Ss[DM[qs][Qb[6]]] && FM(DM[qs][Qb[0]], Qb[21]);
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850-L4859` → after: `L4973-L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4973-L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973-L4983) · [Before (L4850-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850-L4859)

```diff
-             iF = (0, ku[fu[9]])(),
-             bF = iF !== fu[16] && (0, lc[fu[151]])(iF);
-           bF && !sF && ic(iF, fu[40]), nF && ic("ix", fu[40]), xF && ic("il", fu[40]);
-           for (let IF = fu[1]; IF < TF; IF++) ic(PF[IF], fu[44]);
-           for (let IF = fu[1]; IF < Jc[fu[0]]; IF++) DF[Jc[IF][fu[1]]] && ic(Jc[IF][fu[2]], fu[44]);
-           DF[Sc] && ic("mk:lk", fu[44]);
-           const oF = (FF => {
-             for (let cF = fu[1]; cF < tc[fu[0]]; cF++)
-               if (FF === tc[cF]) return tc[cF];
-             return fu[16]
+             vs = (Qb[6], db[Qb[30]])(),
+             Fs = vs !== Qb[4] && (Qb[6], fM[Qb[132]])(vs);
+           Fs && !as && FM(vs, Qb[19]), hs && FM("ix", Qb[19]), Ks && FM("il", Qb[19]);
+           for (let qs = Qb[6]; qs < xs; qs++) FM(ks[qs], Qb[21]);
+           for (let qs = Qb[6]; qs < tM[Qb[1]]; qs++) Ss[tM[qs][Qb[6]]] && FM(tM[qs][Qb[0]], Qb[21]);
+           Ss[GM] && FM("mk:lk", Qb[21]);
+           const ds = ((...ss) => {
+             ss[Qb[1]] = Qb[0];
+             for (let Ms = Qb[6]; Ms < UM[Qb[1]]; Ms++)
+               if (ss[Qb[6]] === UM[Ms]) return UM[Ms];
+             return Qb[4]
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4861-L4863` → after: `L4985-L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4985-L4987) · [Before (L4861-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4861-L4863)

```diff
-           if (oF !== fu[16] && ic(oF, fu[44]), IF !== fu[16] && fF(IF.emitReplaced) === fu[44] && ic("mk:em", fu[44]), Mc && ic("3s", fu[40]), Zs.ab && ic("3b", fu[40]), pF(), RF && ic("3d", fu[40]), sF && ic("3g", fu[40]), iF === fu[16] || bF || ic(iF, fu[40]), YF !== fu[16] &&  … [truncated]
-             const FF = fF(IF[fu[140] + "mMeshHitStac" + fu[150]]);
-             typeof FF === fu[31] && (VF = (0, Qu[fu[151]])(FF, GF, GF[fu[0]] - fu[2]))
+           if (ds !== Qb[4] && FM(ds, Qb[21]), qs !== Qb[4] && Ws(qs.emitReplaced) === Qb[21] && FM("mk:em", Qb[21]), cM && FM("3s", Qb[19]), Na.$ && FM("3b", Qb[19]), Qs(), Us && FM("3d", Qb[19]), as && FM("3g", Qb[19]), vs === Qb[4] || Fs || FM(vs, Qb[19]), Bs !== Qb[4] && FM(Bs … [truncated]
+             const ss = Ws(qs[Qb[149] + "mMeshHitStac" + Qb[160]]);
+             typeof ss === Qb[22] && (Gs = (Qb[6], ob[Qb[160]])(ss, Xs, Xs[Qb[1]] - Qb[0]))
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4865-L4870` → after: `L4989-L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4989-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4989-L4994) · [Before (L4865-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4865-L4870)

```diff
-           VF !== fu[16] && ic(VF, fu[40]), zF === fu[16] && FI[fu[23]] !== fu[16] && eu(zF = (0, Qu[fu[45]])(FI[fu[23]]), BF = (0, Qu[fu[155]])(FI[fu[23]], fF((() => FI[fu[8]] === fu[16] ? fu[16] : (0, Zs[fu[153]])(FI[fu[8]]))))), zF !== fu[16] && ic(zF, fu[40]), BF !== fu[16] && … [truncated]
-           const kF = (0, Qu[fu[154]])(FI[fu[155]], FI[fu[150]]);
-           if (kF !== fu[16] && ic(kF, fu[40]), Fc === fu[1]) return fu[16];
-           if (FF[fu[14]] === fu[16] && vF[fu[1]] && !(0, iu[fu[17]])(WF[fu[1]]))
-             for (let IF = fu[2]; IF < uF; IF++)
-               if (vF[IF] && (0, iu[fu[17]])(WF[IF])) {
+           Gs !== Qb[4] && FM(Gs, Qb[19]), Os === Qb[4] && qq[Qb[104]] !== Qb[4] && Eb(Os = (Qb[6], ob[Qb[31]])(qq[Qb[104]]), is = (Qb[6], ob[Qb[104]])(qq[Qb[104]], Ws((() => qq[Qb[30]] === Qb[4] ? Qb[4] : (Qb[6], Na[Qb[162]])(qq[Qb[30]]))))), Os !== Qb[4] && FM(Os, Qb[19]), is != … [truncated]
+           const os = (Qb[6], ob[Qb[86]])(qq[Qb[20]], qq[Qb[163]]);
+           if (os !== Qb[4] && FM(os, Qb[19]), qM === Qb[6]) return Qb[4];
+           if (bs === Qb[4] && MM[Qb[6]] && !(Qb[6], gb[Qb[126]])(sM[Qb[6]]))
+             for (let qs = Qb[0]; qs < gs; qs++)
+               if (MM[qs] && (Qb[6], gb[Qb[126]])(sM[qs])) {
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4872-L4873` → after: `L4996-L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4996-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4996-L4997) · [Before (L4872-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872-L4873)

```diff
-                 for (let cF = IF; cF > fu[1]; cF--) eu(WF[cF] = WF[cF - fu[2]], vF[cF] = vF[cF - fu[2]]);
-                 eu(WF[fu[1]] = FF, vF[fu[1]] = fu[44]);
+                 for (let Ms = qs; Ms > Qb[6]; Ms--) Eb(sM[Ms] = sM[Ms - Qb[0]], MM[Ms] = MM[Ms - Qb[0]]);
+                 Eb(sM[Qb[6]] = ss, MM[Qb[6]] = Qb[21]);
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4875-L4877` → after: `L4999-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4999-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L4999-L5003) · [Before (L4875-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4875-L4877)

```diff
-               } if (eu(FF[fu[156]] = fu[1], FF[fu[6]] = FF[fu[14]] === fu[16] ? fu[1] : uF), FF[fu[6]] > fu[1] && iF !== fu[16] && bF && !sF) {
-             for (let cF = FF[fu[6]]; cF > fu[1]; cF--) eu(WF[cF] = WF[cF - fu[2]], vF[cF] = vF[cF - fu[2]]);
-             eu(WF[fu[1]] = iF, vF[fu[1]] = fu[40], FF[fu[156]] = fu[2], FF[fu[6]]++)
+               } let Zs = Qb[6],
+             Es = bs === Qb[4] ? Qb[6] : gs;
+           if (Es > Qb[6] && vs !== Qb[4] && Fs && !as) {
+             for (let ss = Es; ss > Qb[6]; ss--) Eb(sM[ss] = sM[ss - Qb[0]], MM[ss] = MM[ss - Qb[0]]);
+             Eb(sM[Qb[6]] = vs, MM[Qb[6]] = Qb[19], Zs = Qb[0], Es++)
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879-L4886` → after: `L5005-L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5005-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5005-L5013) · [Before (L4879-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879-L4886)

```diff
-           if (FF[-fu[38]] = fu[1], cc++ % fu[4] === fu[2])
-             for (let IF = fu[2]; IF < Fc; IF++) bc(IF) < bc(FF[-fu[38]]) && (FF[-fu[38]] = IF);
-           const QF = WF[FF[-fu[38]]];
-           (vF[FF[-fu[38]]] ? sc : Kc)[QF] = Ic++;
-           const tF = FF[-fu[38]] >= FF[fu[156]] && FF[-fu[38]] < FF[fu[6]];
-           if (!vF[FF[-fu[38]]] || QF === FF[fu[14]] || FF[-fu[38]] === fu[1] && !tF) return QF === fu[130] ? (0, iu.M)(DF[zc], iu[fu[8]]) : QF;
-           const MF = (FF[-fu[157]] = FF[fu[14]]) !== fu[16] && void 0 !== FF[-fu[157]] ? FF[-fu[157]] : WF[fu[1]];
-           return MF !== Ac && eu(Ac = MF, uc = (0, Zs[fu[69]])(fu[16])), uc[QF] ??= (0, iu.G)(QF, MF)
+           let cs = Qb[6];
+           if (PM++ % Qb[2] === Qb[0])
+             for (let qs = Qb[0]; qs < qM; qs++) zM(qs) < zM(cs) && (cs = qs);
+           const ps = sM[cs];
+           (MM[cs] ? bM : YM)[ps] = aM++;
+           const Hs = cs >= Zs && cs < Es;
+           if (!MM[cs] || ps === bs || cs === Qb[6] && !Hs) return ps === Qb[142] ? (Qb[6], gb[Qb[164]])(Ss[iM], gb[Qb[31]]) : ps;
+           const Ls = (ss = bs) !== Qb[4] && ss !== void Qb[6] ? ss : sM[Qb[6]];
+           return Ls !== gM && Eb(gM = Ls, vM = (Qb[6], Na[Qb[86]])(Qb[4])), vM[ps] ??= (Qb[6], gb[Qb[165]])(ps, Ls)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4889-L4894` → after: `L5016-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5016-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5016-L5021) · [Before (L4889-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4889-L4894)

```diff
-       let Uc = XI[fu[133]][fu[158]];
-       const hc = () => Lc !== XI[fu[133]][fu[158]] ? Lc : Uc;
-       let mc = fu[1],
-         nc = fu[4],
-         Zc = fu[1],
-         jc = fu[1];
+       let CM = lq[Qb[143]][Qb[166]];
+       const eM = () => HM !== lq[Qb[143]][Qb[166]] ? HM : CM;
+       let hM = Qb[6],
+         NM = Qb[2],
+         uM = Qb[6],
+         VM = Qb[6];
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4897-L4898` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5024) · [Before (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4897-L4898)

```diff
-         checkEvent: (...FF) => {
-           FF[fu[0]] = fu[2];
+         checkEvent: ss => {
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4900-L4905` → after: `L5026-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5026-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5026-L5031) · [Before (L4900-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4900-L4905)

```diff
-             const cF = sF[Dc];
-             if (typeof cF === fu[121] + fu[122] && !(FF[fu[1]] instanceof cF) && !(0, Zs.I)(FF[fu[1]])) return Lc = XI[fu[133]].NotEvent, fu[1];
-             if (FF[fu[1]].isTrusted === fu[40]) return fu[1];
-             let IF = fu[1];
-             for (const KF in FF[fu[1]]) IF++;
-             return IF < fu[64] ? (Lc = XI[fu[133]]["FewPropertie" + fu[17]], fu[1]) : xc()
+             const Ms = as[pM];
+             if (typeof Ms === Qb[130] + Qb[131] && !(ss instanceof Ms) && !(Qb[6], Na[Qb[164]])(ss)) return HM = lq[Qb[143]].NotEvent, Qb[6];
+             if (ss.isTrusted === Qb[19]) return Qb[6];
+             let qs = Qb[6];
+             for (const Ps in ss) qs++;
+             return qs < Qb[43] ? (HM = lq[Qb[143]]["FewPropertie" + Qb[7]], Qb[6]) : nM()
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4907` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5033) · [Before (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4907)

```diff
-           return fu[1]
+           return Qb[6]
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4913)

```diff
-             return fu[1]
+             return Qb[6]
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4918` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5044) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918)

```diff
-           eu(FF[fu[0]] = fu[4], FF[-fu[156]] = fu[15]);
+           Eb(ss[Qb[1]] = Qb[2], ss[Qb[11]] = Qb[3]);
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4920` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5046) · [Before (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4920)

```diff
-             FF[-fu[156]] = FF[fu[2]]()
+             ss[Qb[11]] = ss[Qb[0]]()
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4922` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5048) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4922)

```diff
-           yc[Hc++] = [FF[fu[1]], () => !cF || FF[fu[2]]() !== FF[-fu[156]]]
+           AM[RM++] = [ss[Qb[6]], () => !Ms || ss[Qb[0]]() !== ss[Qb[11]]]
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4924-L4925` → after: `L5050-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5050-L5051) · [Before (L4924-L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4924-L4925)

```diff
-         mG: (...FF) => {
-           FF[fu[0]] = fu[1];
+         iX: (...ss) => {
+           ss[Qb[1]] = Qb[6];
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4928-L4935` → after: `L5054-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5054-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054-L5061) · [Before (L4928-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4928-L4935)

```diff
-             let cF = fu[15],
-               KF = fu[15];
-             if (IF !== fu[16]) {
-               const FF = fF(IF.ni),
-                 sF = "v3" === FF ? fu[6] : "v5" === FF ? fu[37] : "v6" === FF ? fu[41] : fu[4];
-               sF !== fu[4] && (nc = sF);
-               const AF = fF(IF["inbuil" + fu[162] + fu[163]]);
-               typeof AF === fu[146] && AF >= fu[1] && AF <= fu[93] && (AF | fu[1]) === AF && (Zc = AF), eu(cF = fF(IF.reflectApplyHit), KF = fF(IF.definerHit))
+             let Ms = Qb[3],
+               Ps = Qb[3];
+             if (qs !== Qb[4]) {
+               const ss = Ws(qs.Lg),
+                 as = "v3" === ss ? Qb[5] : "v5" === ss ? Qb[65] : "v6" === ss ? Qb[33] : Qb[2];
+               as !== Qb[2] && (NM = as);
+               const Ys = Ws(qs["inbuil" + Qb[170] + Qb[171]]);
+               typeof Ys === Qb[154] && Ys >= Qb[6] && Ys <= Qb[167] && (Ys | Qb[6]) === Ys && (uM = Ys), Eb(Ms = Ws(qs.reflectApplyHit), Ps = Ws(qs.definerHit))
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4937-L4940` → after: `L5063-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5063-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5063-L5066) · [Before (L4937-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4937-L4940)

```diff
-             const sF = FF ? fu[52] : "11" === KF ? fu[93] : "13" === KF ? fu[159] : cF !== fu[15] && cF !== fu[16] ? fu[4] : "10" === KF ? fu[64] : "12" === KF ? fu[59] : fu[1];
-             sF !== fu[1] && (jc = sF)
-           })(cF), mc++ % 10 === fu[1] && (ec(), zu((() => !Yu(sF[AF][fu[147]][fu[147]](), rF))) && (Uc = Uc === XI[fu[133]][fu[160]] ? XI[fu[133]][fu[160]] : XI[fu[133]].Fr), zu((() => !Yu(sF[AF][fu[147]](), rF))) && (Uc = XI[fu[133]][fu[160]])), {
-             flags: cF ? XI[fu[23]].Butto : fu[1],
+             const as = ss ? Qb[61] : "11" === Ps ? Qb[167] : "13" === Ps ? Qb[17] : Ms !== Qb[3] && Ms !== Qb[4] ? Qb[2] : "10" === Ps ? Qb[43] : "12" === Ps ? Qb[46] : Qb[6];
+             as !== Qb[6] && (VM = as)
+           })(Ms), hM++ % 10 === Qb[6] && (SM(), Ob((() => !Bb(as[Ys][Qb[155]][Qb[155]](), zs))) && (CM = CM === lq[Qb[143]][Qb[168]] ? lq[Qb[143]][Qb[168]] : lq[Qb[143]].Fr), Ob((() => !Bb(as[Ys][Qb[155]](), zs))) && (CM = lq[Qb[143]][Qb[168]])), {
+             flags: Ms ? lq[Qb[156]].Butto : Qb[6],
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4942-L4945` → after: `L5068-L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5068-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5068-L5071) · [Before (L4942-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4942-L4945)

```diff
-               [XI[fu[161]].PhysicsVersion, nc],
-               [XI[fu[161]]["Inbuil" + fu[162] + fu[163]], Zc],
-               [XI[fu[161]]["AltCom" + fu[164]], jc],
-               [XI[fu[161]]["ProbeUsedPro" + fu[154]], hc()]
+               [lq[Qb[169]].PhysicsVersion, NM],
+               [lq[Qb[169]]["Inbuil" + Qb[170] + Qb[171]], uM],
+               [lq[Qb[169]]["AltCom" + Qb[172]], VM],
+               [lq[Qb[169]]["ProbeUsedPro" + Qb[126]], eM()]
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4952` → after: `L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5078) · [Before (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4952)

```diff
-     (0, CI.j)(LA.E);
+     (0, Kq.k)(SY.D);
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4954` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5080) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L4954)

```diff
-       Cu = gI.g,
+       pb = mq.e,
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5011-L5013` → after: `L5137-L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5137-L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5137-L5139) · [Before (L5011-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5011-L5013)

```diff
-         for (const sF of IF)
-           if (!(sF.stopped || !sF.loop && cF - sF.at >= 300)) try {
-             this.start(sF, FF, cF)
+         for (const as of qs)
+           if (!(as.stopped || !as.loop && Ms - as.at >= 300)) try {
+             this.start(as, ss, Ms)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5021` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5147) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5021)

```diff
-           pos: sF,
+           pos: as,
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5027` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5027)

```diff
-         } = FF, rF = cF.playGame(KF, qI(FF, IF), sF, AF, uF, iF, bF);
+         } = ss, zs = Ms.playGame(Ps, kq(ss, qs), as, Ys, bs, gs, vs);
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5034-L5035` → after: `L5160-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5160-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5160-L5161) · [Before (L5034-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5034-L5035)

```diff
-         var sF, AF;
-         return null === (sF = null === (AF = this.player) || void 0 === AF ? void 0 : AF.onAudioEvent(FF, cF, IF, KF)) || void 0 === sF || sF
+         var as, Ys;
+         return null === (as = null === (Ys = this.player) || void 0 === Ys ? void 0 : Ys.onAudioEvent(ss, Ms, qs, Ps)) || void 0 === as || as
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5041` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5041)

```diff
-       playGame(FF, cF, IF, KF, sF, AF, uF) {
+       playGame(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5043` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5169) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5043)

```diff
-         if (this.player) return this.player.playGame(FF, cF, IF, KF, sF, AF, uF);
+         if (this.player) return this.player.playGame(ss, Ms, qs, Ps, as, Ys, bs);
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5052` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5178) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052)

```diff
-           maxHearDist: sF,
+           maxHearDist: as,
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5072` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5198) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5072)

```diff
-               sF = aI(KF > 0 ? cF / KF : cF > 0 ? bF.volume : 0),
+               as = Iq(Ps > 0 ? Ms / Ps : Ms > 0 ? vs.volume : 0),
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5075` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5201) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5075)

```diff
-             return bF.volume = sF, bF.fade = IF > 0 && uF !== sF ? {
+             return vs.volume = as, vs.fade = qs > 0 && bs !== as ? {
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5106` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5232) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5106)

```diff
-         client: String(xc.e)
+         client: String(nM.b)
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5129` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5255) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5129)

```diff
-         markLoaded: sF
+         markLoaded: as
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5135` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5261) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5135)

```diff
-             KF() && sF({
+             Ps() && as({
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5143-L5145` → after: `L5269-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5269-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5269-L5271) · [Before (L5143-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5143-L5145)

```diff
-           const sF = uF(FF, "ahead", cF);
-           AF.add(sF), sF.catch((() => {})).finally((() => {
-             AF.delete(sF)
+           const as = bs(ss, "ahead", Ms);
+           Ys.add(as), as.catch((() => {})).finally((() => {
+             Ys.delete(as)
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5152` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5278) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5152)

```diff
-           return 0 === AF.size ? cF : cF.catch((() => uF(FF, "join")))
+           return 0 === Ys.size ? Ms : Ms.catch((() => bs(ss, "join")))
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5282) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5156)

```diff
-       load: FF => (0, nF.w)(si, FF),
+       load: ss => (0, hs.q)(ag, ss),
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5285) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159)

```diff
-       markLoaded: YF.p
+       markLoaded: Bs.r
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5164` → after: `L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5290) · [Before (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5164)

```diff
-       (0, Iu.e)(FF) && (null === (cF = zi) || void 0 === cF || cF.prestart())
+       (0, qb.c)(ss) && (null === (Ms = Og) || void 0 === Ms || Ms.prestart())
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5192` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5318) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5192)

```diff
-           console.error(`${Du} a startup listener threw`, cF)
+           console.error(`${cb} a startup listener threw`, Ms)
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5259` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5385) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259)

```diff
-       Ub = FF => (FF[0] !== ZA.d.Board && FF[0] !== ZA.d.Leaderboard || (Ob = !0), [0, 0]),
+       Av = ss => (ss[0] !== hY.b.Board && ss[0] !== hY.b.Leaderboard || (lv = !0), [0, 0]),
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5275` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5275)

```diff
-       console.warn(`${Du} chunk cancels from the server this session: ${FF}`)
+       console.warn(`${cb} chunk cancels from the server this session: ${ss}`)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5292` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5418) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5292)

```diff
-     const oo = new dK.e(new FK.b);
+     const gF = new TP.d(new qP.b);
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5308` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434) · [Before (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5308)

```diff
-           const cF = yI._.PlayerBound | yI.bb.PlayerChunk;
+           const Ms = Aq.S.PlayerBound | Aq.V.PlayerChunk;
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5312` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5438) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5312)

```diff
-     }(XK.l);
+     }(lP.d);
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5317` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5443) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5317)

```diff
-         this.YG = FF, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.nu = !1
+         this.ez = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.fb = !1
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5326` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5452) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326)

```diff
-         (0, bI.b)(FF) && (this.lossPending = !1);
+         (0, zq.e)(ss) && (this.lossPending = !1);
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5328` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5454) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5328)

```diff
-         this.lastFrameMs = IF, this.lossPending && cF && (0, bI.g)(FF) ? (null === this.undrawnSinceMs || KF > 1e3) && (this.undrawnSinceMs = IF) : this.undrawnSinceMs = null, this.show(this.nu || null !== this.undrawnSinceMs && IF - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = qs, this.lossPending && Ms && (0, zq.k)(ss) ? (null === this.undrawnSinceMs || Ps > 1e3) && (this.undrawnSinceMs = qs) : this.undrawnSinceMs = null, this.show(this.fb || null !== this.undrawnSinceMs && qs - this.undrawnSinceMs >= 2e3)
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5331` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5331)

```diff
-         this.nu = FF, this.show(FF || this.shown)
+         this.fb = ss, this.show(ss || this.shown)
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5334` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5460) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5334)

```diff
-         this.nu = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.fb = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5337` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5463) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5337)

```diff
-         FF !== this.shown && (this.shown = FF, this.YG(FF))
+         ss !== this.shown && (this.shown = ss, this.ez(ss))
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5340` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5466) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5340)

```diff
-       bF.k.YG(YF.m, FF)
+       vs.l.ez(Bs.q, ss)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345-L5346` → after: `L5471-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5471-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5471-L5472) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345-L5346)

```diff
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI.g;
-           this.YG = FF, this.hidden = cF, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qq.i;
+           this.ez = ss, this.hidden = Ms, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5349` → after: `L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/wasmPlay.js#L5475) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/wasmPlay.js#L5349)

```diff
-           this.end(), this.countdown = new RI.c(15e3, (() => {
+           this.end(), this.countdown = new Qq.b(15e3, (() => {
```
