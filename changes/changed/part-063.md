# Changed — Bundle Modifications Report (Part 063 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `63 / 73` (**377** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3532-L3533` → after: `L3708-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3708-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3708-L3725) · [Before (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3532-L3533)

```diff
-       }), Yk(window, "pointermove", (kk => {
-         lk = (kk => dk && "touch" === kk.pointerType && 0 === kk.buttons)(kk) ? "mouse" : kk.pointerType, Vk.has(kk.pointerId) && Wk(Yr.sb.TouchMove, kk), "mouse" !== lk && Sk() && qk(kk, 0, 0)
+       }), pE("pointermove", (mE => {
+         if (mE.isTrusted && (KE = null), Cm.onPointer(mE), bE = (EE => yE && "touch" === EE.pointerType && 0 === EE.buttons)(mE) ? "mouse" : mE.pointerType, mm.has(mE.pointerId) && qm(pu.Cb.TouchMove, mE), "mouse" !== bE && HE() && hE(mE, 0, 0), "mouse" !== mE.pointerType) return … [truncated]
+         const XE = WE(mE);
+         if (mE.button >= 0 && void 0 !== XE && XE !== mE.buttons) {
+           if (!NE(mE)) return;
+           0 === (mE.buttons & Mp(mE.button)) ? (xE("mouseup", mE), dE(mE)) : mE.target === EE && (xE("mousedown", mE), ZE(mE))
+         } else(EE => {
+           EE.isTrusted && (RE ? (xE("mousemove", EE), iE(EE)) : TE || (BE = {
+             x: EE.movementX,
+             y: EE.movementY,
+             locked: DE(),
+             plain: -1 === EE.button
+           }))
+         })(mE)
+       })), OE(window, "pointerup", (EE => {
+         EE.isTrusted && (KE = null), Cm.onPointer(EE), "mouse" === EE.pointerType && WE(EE), mm.delete(EE.pointerId) ? qm(pu.Cb.TouchEnd, EE) : NE(EE) && (xE("mouseup", EE), dE(EE))
+ ... (2 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3547` → after: `L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3547)

```diff
-           null !== kk && (RR = !0, Rk(Yr.sb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, EY.g)(kk.renderScale))), Bk(), jk.resized(), 0 === kR && (kR = requestAnimationFrame(jR))
+           null !== EE && (cm = !0, mE(pu.Cb.Resize, 0, EE.cssWidth, EE.cssHeight, (0, yO.g)(EE.renderScale))), JE(), XE.resized(), 0 === Im && (Im = requestAnimationFrame(Lm))
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3552` → after: `L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740) · [Before (L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3552)

```diff
-         kk.isTrusted && (Rk(Yr.sb.Focus, 0, 0, 0, 0), jk.viewShown() && (0, lj.Y)())
+         EE.isTrusted && (mE(pu.Cb.Focus, 0, 0, 0, 0), XE.viewShown() && (0, yX.S)())
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3557` → after: `L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3745) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3557)

```diff
-           (0, lj.I)(!1), Ok.end(!1), zk = 0
+           (0, yX.F)(!1), Cm.end(!1), FE = 0
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3565` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3753) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3565)

```diff
-         YR(), (0, lj.h)();
+         em(), (0, yX.l)();
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3571` → after: `L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3759) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3571)

```diff
-           for (const [jk, rk] of Vk) Rk(Yr.sb.TouchCancel, ek(jk), rk.x, rk.y, (0, EY.n)(0, kk));
+           for (const [XE, uE] of mm) mE(pu.Cb.TouchCancel, Dm(XE), uE.x, uE.y, (0, yO.j)(0, EE));
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3573` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3573)

```diff
-         })(rk.timeStamp), Rk(Yr.sb.Blur, Yr.m.KeepTouches, 0, 0, 0)), ck && rk.isTrusted && (zY((() => (0, zr.A)() && jk.viewShown()), (() => {
+         })(uE.timeStamp), mE(pu.Cb.Blur, pu.A.KeepTouches, 0, 0, 0)), qE && uE.isTrusted && (WO((() => (0, su.u)() && XE.viewShown()), (() => {
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3583` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771) · [Before (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3583)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, zr.A)() && jk.viewShown() && kk.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, su.u)() && XE.viewShown() && EE.focus({
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3591-L3592` → after: `L3779-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3779-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3779-L3780) · [Before (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3591-L3592)

```diff
-       })), Yk(window, "mousedown", (Rk => {
-         ck && Rk.isTrusted && !document.hasFocus() && (0, zr.A)() && jk.viewShown() && (window.focus(), kk.focus({
+       })), qE && OE(window, "mousedown", (mE => {
+         mE.isTrusted && !document.hasFocus() && (0, su.u)() && XE.viewShown() && (window.focus(), EE.focus({
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3596` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3784) · [Before (L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3596)

```diff
-         document.hidden ? (Rk(Yr.sb.Blur, 0, 0, 0, 0), QR()) : document.hasFocus() && Rk(Yr.sb.Focus, 0, 0, 0, 0)
+         document.hidden ? (mE(pu.Cb.Blur, 0, 0, 0, 0), Am()) : document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599-L3600` → after: `L3787-L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3787-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787-L3788) · [Before (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599-L3600)

```diff
-       }), rk.push((0, ZY.h)((() => {
-         YR(), Rk(Yr.sb.Blur, Yr.m.Release, 0, 0, 0), jk.keysReleased(), Gk(), Fk = 0, QR(), Rk(Yr.sb.Joystick, 0, 0, 0, 0), document.hasFocus() && Rk(Yr.sb.Focus, 0, 0, 0, 0)
+       }), uE.push((0, wO.j)((() => {
+         em(), mE(pu.Cb.Blur, pu.A.Release, 0, 0, 0), XE.keysReleased(), eE(), wE = 0, Am(), mE(pu.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3602` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3790) · [Before (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3602)

```diff
-       const cR = () => Ik && !(0, lj.l)() ? Yr.mc.Lockless : Yr.mc.Released,
+       const Jm = () => TE && !(0, yX.o)() ? pu.yc.Lockless : pu.yc.Released,
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3604` → after: `L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3792) · [Before (L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3604)

```diff
-           Tk() && (Jk = !1, Nk = !1), Rk(Yr.sb.PointerLock, Tk() ? Yr.mc.Locked : cR(), 0, 0, 0), (0, lj.O)(Tk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
+           DE() && (kE = !1, rE = !1), mE(pu.Cb.PointerLock, DE() ? pu.yc.Locked : Jm(), 0, 0, 0), (0, yX.N)(DE(), null === EE || void 0 === EE ? void 0 : EE.timeStamp)
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3797) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-         Jk ||= Nk, Nk = !1, (0, lj.v)()
+         kE ||= rE, rE = !1, (0, yX.x)()
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3612-L3614` → after: `L3800-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3800-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3802) · [Before (L3612-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3612-L3614)

```diff
-       }), Ik && rk.push((0, lj.x)((() => {
-         Rk(Yr.sb.PointerLock, cR(), 0, 0, 0)
-       }))), rR(), Rk(document.hasFocus() ? Yr.sb.Focus : Yr.sb.Blur, 0, 0, 0, 0), yR(), () => {
+       }), TE && uE.push((0, yX.y)((() => {
+         mE(pu.Cb.PointerLock, Jm(), 0, 0, 0)
+       }))), Mm(), mE(document.hasFocus() ? pu.Cb.Focus : pu.Cb.Blur, 0, 0, 0, 0), Tm(), () => {
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3618-L3622` → after: `L3806-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3806-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806-L3810) · [Before (L3618-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3618-L3622)

```diff
-     var AQ = jk(6119),
-       CQ = jk(6913),
-       EQ = jk(39010),
-       GQ = jk(62);
-     const LQ = new Map(oY.b.map(((kk, Rk) => [kk, Rk]))),
+     var bp = XE(6136),
+       Hp = XE(6932),
+       hp = XE(38731),
+       jp = XE(69);
+     const zp = new Map(GO.d.map(((EE, mE) => [EE, mE]))),
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3627` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3815) · [Before (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3627)

```diff
-       return `${GQ.c}${kk}`
+       return `${jp.d}${EE}`
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3634` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3822) · [Before (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3634)

```diff
-         const kk = "string" === typeof jk ? oY.e[jk] : void 0;
+         const EE = "string" === typeof XE ? GO.k[XE] : void 0;
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3642` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3830) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642)

```diff
-         for (const [kk, Rk] of Object.entries(oY.c)) this.keys.set(kk, Rk);
+         for (const [EE, mE] of Object.entries(GO.h)) this.keys.set(EE, mE);
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3657` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3845) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3657)

```diff
-             Qk = Array.isArray(Yk) ? dQ(Yk) : oY.c[jk];
+             pE = Array.isArray(OE) ? Rp(OE) : GO.h[XE];
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3664-L3665` → after: `L3852-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3852-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852-L3853) · [Before (L3664-L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3664-L3665)

```diff
-           jk(Yr.sb.Binding, 0, 0, 0, rk | Yr.j.Clear << 8);
-           for (const Qk of [...Rk, ...null !== (Yk = oY.d[kk]) && void 0 !== Yk ? Yk : []]) {
+           XE(pu.Cb.Binding, 0, 0, 0, uE | pu.x.Clear << 8);
+           for (const pE of [...mE, ...null !== (OE = GO.i[EE]) && void 0 !== OE ? OE : []]) {
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3667` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667)

```diff
-             jk(Yr.sb.Binding, Qk, 0, 0, rk | Yr.j.Add << 8)
+             XE(pu.Cb.Binding, pE, 0, 0, uE | pu.x.Add << 8)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3674-L3675` → after: `L3862-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3862-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3862-L3863) · [Before (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3674-L3675)

```diff
-         for (const rk of oY.i)
-           for (const Rk of null !== (kk = this.keys.get(oY.b[rk])) && void 0 !== kk ? kk : []) {
+         for (const uE of GO.m)
+           for (const mE of null !== (EE = this.keys.get(GO.d[uE])) && void 0 !== EE ? EE : []) {
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3681` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3869) · [Before (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3681)

```diff
-           for (const kk of null !== (Rk = this.keys.get(rk)) && void 0 !== Rk ? Rk : []) {
+           for (const EE of null !== (mE = this.keys.get(uE)) && void 0 !== mE ? mE : []) {
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3691` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3691)

```diff
-             for (const Rk of null !== (jk = this.keys.get(kk)) && void 0 !== jk ? jk : []) {
+             for (const mE of null !== (XE = this.keys.get(EE)) && void 0 !== XE ? XE : []) {
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3698-L3699` → after: `L3886-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3886-L3887) · [Before (L3698-L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3698-L3699)

```diff
-     var SQ = jk(7809),
-       qQ = jk(42216);
+     var fp = XE(7858),
+       Kp = XE(41912);
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3707` → after: `L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3895) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707)

```diff
-         return jk ? `${kk} ${jk}` : String(kk)
+         return XE ? `${EE} ${XE}` : String(EE)
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3713` → after: `L3901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3901) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3713)

```diff
-       kk === Yr.R.InputAction && rk === Yr.lb && pQ.push(Rk.getUint32(jk, !0))
+       EE === pu.eb.InputAction && uE === pu.yb && Np.push(mE.getUint32(XE, !0))
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3715-L3716` → after: `L3903-L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3903-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3903-L3904) · [Before (L3715-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715-L3716)

```diff
-     var FQ = jk(44097),
-       HQ = jk(41634);
+     var wp = XE(43759),
+       Gp = XE(41348);
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3719-L3722` → after: `L3907-L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3907-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907-L3910) · [Before (L3719-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3719-L3722)

```diff
-     var tQ = jk(6620);
-     var XQ = jk(41748),
-       xQ = jk(44104),
-       JQ = jk(12);
+     var Vp = XE(6627);
+     var Yp = XE(41444),
+       kp = XE(43767),
+       rp = XE(8);
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-       const jk = JQ.sb.encode(Rk);
+       const XE = rp.lb.encode(mE);
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3727` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3915) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727)

```diff
-         let jk = Rk >= 0 ? 2 * Rk : 2 * -Rk - 1;
+         let XE = mE >= 0 ? 2 * mE : 2 * -mE - 1;
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3735` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3923) · [Before (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735)

```diff
-       const kk = ["length", 0, 36, 1, "t", 2, "a", 232, 199, null, 5, "b", 4, 221, 3, 39, "resolv", "e", "then", 6, "g", 53, 88, 239, 8, 79, 150, "postCo", "okies", void 0, 244, !1, !0, 139, 241, 7, 92, 114, 110, "h", 153, "string", "Invalid data key provided (not type string)",  … [truncated]
+       const EE = ["length", 0, 1, 2, 3, 224, "u", "e", !0, 256, 65537, "a", void 0, 100, 30, "resolv", "then", "postCo", "okies", 169, null, "b", 84, 8, "g", "f", 165, 176, 240, "i", 140, 60, "=", 7, "c", 236, 5, 46, 61, 126, 34, 204, 11, 118, "Block ", "image "];
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3738-L3742` → after: `L3926-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3926-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926-L3930) · [Before (L3738-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3738-L3742)

```diff
-       const rk = (kk[1], JQ[kk[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Yk = (kk[1], JQ[kk[4]])("QkFCWUxPTg=="),
-         Qk = (kk[1], JQ[kk[4]])("QW5kZXNpdGU="),
-         wk = (kk[1], JQ[kk[4]])("U21vb3RoIEdyYW5pdGU="),
-         Tk = (kk[1], JQ[kk[4]])("RGlvcml0ZQ=="),
+       const uE = (EE[1], rp[EE[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + EE[32]),
+         OE = (EE[1], rp[EE[6]])("QkFCWUxPTg=="),
+         pE = (EE[1], rp[EE[6]])("QW5kZXNpdGU="),
+         lE = (EE[1], rp[EE[6]])("U21vb3RoIEdyYW5pdGU="),
+         UE = (EE[1], rp[EE[6]])("RGlvcml0ZQ=="),
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3758-L3763` → after: `L3936-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3936-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3936-L3948) · [Before (L3758-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3758-L3763)

```diff
-             postJsonWithMetricsCookiesAndCustomResponse: yk
-           }] = await Promise.all([Promise[kk[16] + kk[17]]()[kk[18]]((() => jk(1543))), Promise[kk[16] + kk[17]]()[kk[18]](((...rk) => (rk[kk[0]] = kk[1], "kxat92" in Rk && function(...Rk) {
-             Uk(Rk[kk[0]] = kk[1], Rk[kk[26]] = function(...Rk) {
-               for (Uk(Rk[kk[0]] = kk[3], Rk[kk[3]] = kk[1], Rk[-kk[21]] = {}, Rk[kk[22]] = kk[1], Rk[-kk[23]] = kk[1], Rk[-kk[25]] = kk[1], Rk[kk[19]] = Rk[kk[1]].length), Rk[kk[20]] = kk[1]; Rk[kk[20]] < Rk[kk[19]]; Rk[kk[20]]++) {
-                 for (Uk(Rk[-kk[21]] = {}, Rk[kk[22]] = kk[1], Rk[-kk[23]] = kk[3]), Rk[kk[24]] = Rk[kk[20]] + kk[3]; Rk[kk[24]] < Rk[kk[19]]; Rk[kk[24]]++) Rk[kk[1]][Rk[kk[20]]].x !== Rk[kk[1]][Rk[kk[24]]].x || Rk[kk[1]][Rk[kk[20]]].y !== Rk[kk[1]][Rk[kk[24]]].y ? (Rk[kk[1]][Rk[k … [truncated]
-                 Uk(Rk[kk[22]] += Rk[-kk[23]], Rk[kk[3]] = Math.max(Rk[kk[3]], Rk[kk[22]]))
+             ["postJsonWithMetricsCookiesAndCustomRespons" + EE[7]]: qE
+           }] = await Promise.all([Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "G6nHmEo" in mE && function(...mE) {
+             mE[EE[0]] = EE[1];
+             const XE = require("big-integer");
+             CE(mE[EE[11]] = class {
+               static randomPrime(...mE) {
+                 mE[EE[0]] = EE[2];
+                 const uE = XE.one.shiftLeft(mE[EE[1]] - EE[2]),
+                   OE = XE.one.shiftLeft(mE[EE[1]]).prev();
+                 for (; EE[8];) {
+                   let mE = XE.randBetween(uE, OE);
+                   if (mE.isProbablePrime(EE[9])) return mE
+                 }
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3765-L3767` → after: `L3950-L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3950-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950-L3985) · [Before (L3765-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3765-L3767)

```diff
-               return Rk[kk[3]]
-             }, console.log(Rk[kk[26]]))
-           }(), jk(1463))))]), Ak = Tk.getHttpUrlFromWebSocketUrl(rk.endpoint), Ck = rk[kk[27] + kk[28]] === kk[9] ? kk[29] : await rk[kk[27] + kk[28]]();
+               static generate(...mE) {
+                 mE[EE[0]] = EE[2];
+                 const uE = XE(EE[10]);
+                 let OE, pE;
+                 mE[EE[11]] = EE[12];
+                 do {
+                   CE(OE = this.randomPrime(mE[EE[1]] / EE[3]), pE = this.randomPrime(mE[EE[1]] / EE[3]), mE[EE[11]] = XE.lcm(OE.prev(), pE.prev()))
+                 } while (XE.gcd(uE, mE[EE[11]]).notEquals(EE[2]) || OE.minus(pE).abs().shiftRight(mE[EE[1]] / EE[3] - EE[13]).isZero());
+                 return {
+                   e: uE,
+                   n: OE.multiply(pE),
+                   d: uE.modInv(mE[EE[11]])
+                 }
+               }
+               static encrypt(...mE) {
+                 return mE[EE[0]] = EE[4], XE(mE[EE[1]]).modPow(mE[EE[3]], mE[EE[2]])
+ ... (20 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3795-L3802` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L3999) · [Before (L3795-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3795-L3802)

```diff
-             Uk(Rk[kk[0]] = kk[1], Rk[-kk[36]] = function(...jk) {
-               return Uk(jk[kk[0]] = kk[5], jk[-kk[33]] = [], jk[kk[14]] = jk[kk[1]].length, jk[kk[1]].sort(((kk, Rk) => kk - Rk)), Rk[kk[34]](jk[-kk[33]], [], kk[1], jk[kk[14]], jk[kk[1]], jk[kk[3]])), jk[-kk[33]]
-             }, Rk[kk[34]] = function(...jk) {
-               if (Uk(jk[kk[0]] = kk[19], jk[kk[19]] = kk[9]), !(jk[kk[10]] < kk[1])) {
-                 if (jk[kk[10]] === kk[1]) return jk[kk[1]].push(jk[kk[3]]);
-                 for (jk[kk[35]] = jk[kk[5]]; jk[kk[35]] < jk[kk[14]] && !(jk[kk[12]][jk[kk[35]]] > jk[kk[10]]); jk[kk[35]]++) jk[kk[35]] > jk[kk[5]] && jk[kk[12]][jk[kk[35]]] === jk[kk[12]][jk[kk[35]] - kk[3]] || Uk(jk[kk[19]] = Array.from(jk[kk[3]]), jk[kk[19]].push(jk[kk[12]][j … [truncated]
-               }
-             }, console.log(Rk[-kk[36]]))
+             mE[EE[0]] = EE[1]
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3804-L3805` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4001-L4002) · [Before (L3804-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3804-L3805)

```diff
-           "FAu23Xz" in Rk && Qk(), await ck(jk, "/persisted/keep-alive", {
-             type: "GA",
+           "giglcp" in mE && pE(), await DE(XE, "/persisted/keep-alive", {
+             type: "qI",
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3807` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004) · [Before (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3807)

```diff
-           }, kk[14])
+           }, EE[4])
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3809-L3818` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4006) · [Before (L3809-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3809-L3818)

```diff
-           function yk(...Rk) {
-             Uk(Rk[kk[0]] = kk[1], Rk[kk[6]] = function(...Rk) {
-               for (Uk(Rk[kk[0]] = kk[3], Rk[kk[6]] = kk[1], Rk[kk[11]] = {}, Rk[kk[14]] = kk[1], Rk[kk[38]] = kk[1], Rk[kk[40]] = kk[1], Rk[-kk[37]] = Rk[kk[1]].length), Rk[kk[20]] = kk[1]; Rk[kk[20]] < Rk[-kk[37]]; Rk[kk[20]]++) {
-                 for (Uk(Rk[kk[11]] = {}, Rk[kk[14]] = kk[1], Rk[kk[38]] = kk[3]), Rk[kk[39]] = Rk[kk[20]] + kk[3]; Rk[kk[39]] < Rk[-kk[37]]; Rk[kk[39]]++) Rk[kk[1]][Rk[kk[20]]].x !== Rk[kk[1]][Rk[kk[39]]].x || Rk[kk[1]][Rk[kk[20]]].y !== Rk[kk[1]][Rk[kk[39]]].y ? (Rk[kk[1]][Rk[kk … [truncated]
-                 Uk(Rk[kk[14]] += Rk[kk[38]], Rk[kk[6]] = Math.max(Rk[kk[6]], Rk[kk[14]]))
-               }
-               return Rk[kk[6]]
-             }, console.log(Rk[kk[6]]))
-           }
-           "Z7j9JD" in Rk && yk(), console.warn(Tk)
+           console.warn(lE)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3821-L3823` → after: `L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4009) · [Before (L3821-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821-L3823)

```diff
-       const yk = (...jk) => (jk[kk[0]] = kk[5], "bGn9Mwp" in Rk && function(...Rk) {
-         Rk[kk[0]] = kk[1]
-       }(), Object.getOwnPropertyDescriptor(jk[kk[1]], jk[kk[3]]));
+       const qE = (...mE) => (mE[EE[0]] = EE[3], Object.getOwnPropertyDescriptor(mE[EE[1]], mE[EE[2]]));
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3828-L3836` → after: `L4014-L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4014-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4014-L4031) · [Before (L3828-L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3828-L3836)

```diff
-       fQ = (...jk) => (jk[kk[0]] = kk[1], "FDQ9VvV" in Rk && function(...Rk) {
-         Uk(Rk[kk[0]] = kk[1], Rk[-kk[52]] = function(...Rk) {
-           if (Uk(Rk[kk[0]] = kk[3], Rk[kk[3]] = Rk[kk[1]].length), Rk[kk[3]] < kk[5]) return kk[1];
-           if (Uk(Rk[kk[5]] = Math.max(...Rk[kk[1]]), Rk[-kk[45]] = Math.min(...Rk[kk[1]])), Rk[kk[5]] === Rk[-kk[45]]) return kk[1];
-           for (Uk(Rk[kk[48]] = Array(Rk[kk[3]] - kk[3]).fill(Number.MAX_SAFE_INTEGER), Rk[kk[17]] = Array(Rk[kk[3]] - kk[3]).fill(Number.MIN_SAFE_INTEGER), Rk[kk[47]] = Math.ceil((Rk[kk[5]] - Rk[-kk[45]]) / (Rk[kk[3]] - kk[3])), Rk[kk[46]] = kk[1]), Rk[kk[39]] = kk[1]; Rk[kk[39]] … [truncated]
-           for (Uk(Rk[kk[50]] = Number.MIN_SAFE_INTEGER, Rk[kk[51]] = Rk[-kk[45]]), Rk[kk[49]] = kk[1]; Rk[kk[49]] < Rk[kk[3]] - kk[3]; Rk[kk[49]]++) Rk[kk[48]][Rk[kk[49]]] === Number.MAX_SAFE_INTEGER && Rk[kk[17]][Rk[kk[49]]] === Number.MIN_SAFE_INTEGER || Uk(Rk[kk[50]] = Math.ma … [truncated]
-           return Rk[kk[50]] = Math.max(Rk[kk[50]], Rk[kk[5]] - Rk[kk[51]]), Rk[kk[50]]
-         }, console.log(Rk[-kk[52]]))
-       }(), (kk[1], JQ.N)(), yk(navigator, rk) !== kk[29] ? Qk : yk(window, Yk) === kk[29] ? wk : Tk), iQ = async rk => {
+       ap = () => {
+         if ((EE[1], rp.K)(), qE(navigator, uE) !== EE[12]) {
+           function XE() {
+             console.log((function(...mE) {
+               if (CE(mE[EE[0]] = EE[2], mE[EE[2]] = mE[EE[1]].length), mE[EE[2]] < EE[3]) return EE[1];
+               if (CE(mE[EE[21]] = Math.max(...mE[EE[1]]), mE[EE[22]] = Math.min(...mE[EE[1]])), mE[EE[21]] === mE[EE[22]]) return EE[1];
+               for (CE(mE[EE[26]] = Array(mE[EE[2]] - EE[2]).fill(Number.MAX_SAFE_INTEGER), mE[-EE[27]] = Array(mE[EE[2]] - EE[2]).fill(Number.MIN_SAFE_INTEGER), mE[EE[25]] = Math.ceil((mE[EE[21]] - mE[EE[22]]) / (mE[EE[2]] - EE[2])), mE[EE[24]] = EE[1]), mE[EE[23]] = EE[1]; mE[EE … [truncated]
+               for (CE(mE[EE[29]] = Number.MIN_SAFE_INTEGER, mE[-EE[30]] = mE[EE[22]]), mE[-EE[28]] = EE[1]; mE[-EE[28]] < mE[EE[2]] - EE[2]; mE[-EE[28]]++) mE[EE[26]][mE[-EE[28]]] === Number.MAX_SAFE_INTEGER && mE[-EE[27]][mE[-EE[28]]] === Number.MIN_SAFE_INTEGER || CE(mE[EE[29]] … [truncated]
+               return mE[EE[29]] = Math.max(mE[EE[29]], mE[EE[21]] - mE[-EE[30]]), mE[EE[29]]
+             }))
+           }
+           return "A4PBnf" in mE && XE(), pE
+         }
+         return qE(window, OE) === EE[12] ? lE : UE
+       }, tp = async uE => {
+         "tgrWMs" in mE && function(...mE) {
+ ... (2 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3839-L3851` → after: `L4034-L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4034-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4034-L4040) · [Before (L3839-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3839-L3851)

```diff
-             var jk;
-             Uk(Rk[kk[0]] = kk[1], jk = function(...Rk) {
-               Uk(Rk[kk[0]] = kk[3], this.capacity = Rk[kk[1]], this.length = kk[1], this.map = {}, this.head = kk[9], this.tail = kk[9])
-             }, jk.prototype.get = function(...Rk) {
-               var jk;
-               return Uk(Rk[kk[0]] = kk[3], jk = this.map[Rk[kk[1]]]), jk ? (this.remove(jk), this.insert(jk.key, jk.val), jk.val) : -kk[3]
-             }, jk.prototype.put = function(...Rk) {
-               Uk(Rk[kk[0]] = kk[5], this.map[Rk[kk[1]]] ? (this.remove(this.map[Rk[kk[1]]]), this.insert(Rk[kk[1]], Rk[kk[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(Rk[kk[1]], Rk[kk[3]])) : (this.insert(Rk[kk[1]], Rk[kk[3]]), this.length++))
-             }, jk.prototype.remove = function(...Rk) {
-               Uk(Rk[kk[0]] = kk[3], Rk[kk[6]] = Rk[kk[1]].prev, Rk[kk[11]] = Rk[kk[1]].next), Rk[kk[11]] && (Rk[kk[11]].prev = Rk[kk[6]]), Rk[kk[6]] && (Rk[kk[6]].next = Rk[kk[11]]), this.head === Rk[kk[1]] && (this.head = Rk[kk[11]]), this.tail === Rk[kk[1]] && (this.tail = Rk[k … [truncated]
-             }, jk.prototype.insert = function(...Rk) {
-               Uk(Rk[kk[0]] = kk[5], Rk[kk[5]] = new List(Rk[kk[1]], Rk[kk[3]]), this.tail ? (this.tail.next = Rk[kk[5]], Rk[kk[5]].prev = this.tail, this.tail = Rk[kk[5]]) : (this.tail = Rk[kk[5]], this.head = Rk[kk[5]]), this.map[Rk[kk[1]]] = Rk[kk[5]])
-             }, console.log(jk))
+             CE(mE[EE[0]] = EE[1], mE[EE[37]] = function(...mE) {
+               for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = EE[1], mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[1], mE[EE[36]] = EE[1], mE[EE[25]] = mE[EE[1]].length), mE[EE[33]] = EE[1]; mE[EE[33]] < mE[EE[25]]; mE[EE[33]]++) {
+                 for (CE(mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[2]), mE[EE[23]] = mE[EE[33]] + EE[2]; mE[EE[23]] < mE[EE[25]]; mE[EE[23]]++) mE[EE[1]][mE[EE[33]]].x !== mE[EE[1]][mE[EE[23]]].x || mE[EE[1]][mE[EE[33]]].y !== mE[EE[1]][mE[EE[23]]].y ? (mE[EE[1]][mE[EE … [truncated]
+                 CE(mE[EE[34]] += mE[-EE[35]], mE[EE[11]] = Math.max(mE[EE[11]], mE[EE[34]]))
+               }
+               return mE[EE[11]]
+             }, console.log(mE[EE[37]]))
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3853` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4042) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3853)

```diff
-           "v14lXn" in Rk && Yk();
+           "n0RpJJ" in mE && OE();
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3857-L3863` → after: `L4046-L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4046-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046-L4088) · [Before (L3857-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3857-L3863)

```diff
-             } = await Promise[kk[16] + kk[17]]()[kk[18]](((...rk) => (rk[kk[0]] = kk[1], "RP_3gx" in Rk && (module.exports = async (Rk = () => {
-               throw new Error("No redacted path provided")
-             }) => {
-               const jk = new Set(process.argv.slice(kk[5]));
-               if (!jk.has("--version")) {
-                 if (jk.size !== kk[3]) return kk[31];
-                 if (!jk.has("-v")) return kk[31]
+             } = await Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "Em4VP_B" in mE && function(...mE) {
+               CE(mE[EE[0]] = EE[1], mE[EE[41]] = function(...mE) {
+                 for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = mE[EE[1]].length, mE[EE[40]] = [], mE[EE[34]] = EE[1], mE[-EE[39]] = EE[1], mE[EE[1]].sort(((EE, mE) => EE - mE))), mE[EE[38]] = EE[1]; mE[EE[38]] < mE[EE[11]]; mE[EE[38]]++)
+                   if (!(mE[EE[38]] > EE[1] && mE[EE[1]][mE[EE[38]]] === mE[EE[1]][mE[EE[38]] - EE[2]]))
+                     for (CE(mE[EE[34]] = mE[EE[38]] + EE[2], mE[-EE[39]] = mE[EE[11]] - EE[2]); mE[EE[34]] < mE[-EE[39]];)
+                       if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] < EE[1]) mE[EE[34]]++;
+                       else if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] > EE[1]) mE[-EE[39]]--;
+                 else {
+                   for (mE[EE[40]].push([mE[EE[1]][mE[EE[38]]], mE[EE[1]][mE[EE[34]]], mE[EE[1]][mE[-EE[39]]]]); mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[EE[34]]] === mE[EE[1]][mE[EE[34]] + EE[2]];) mE[EE[34]]++;
+                   for (; mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[-EE[39]]] === mE[EE[1]][mE[-EE[39]] - EE[2]];) mE[-EE[39]]--;
+                   CE(mE[EE[34]]++, mE[-EE[39]]--)
+                 }
+                 return mE[EE[40]]
+               }, console.log(mE[EE[41]]))
+             }(), XE(2429))));
+           await lE(EE[44] + EE[45] + "post", ((...XE) => (XE[EE[0]] = EE[1], "i9ceAV" + EE[24] in mE && function(...mE) {
+ ... (27 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865-L3867` → after: `L4090-L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4090-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4090-L4108) · [Before (L3865-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865-L3867)

```diff
-               return await (async () => void 0 === await Rk() ? " (local)" : "")(), kk[32]
-             }), jk(2412))));
-           await Tk(kk[53] + kk[54] + "post", (() => ck(rk, "/images/" + Qk + ".png", {
+               static decrypt(...mE) {
+                 return mE[EE[0]] = EE[4], XE(mE[EE[1]]).modPow(mE[EE[2]], mE[EE[3]])
+               }
+               static encode(EE) {
+                 const mE = EE.split("").map((EE => EE.charCodeAt())).join("");
+                 return XE(mE)
+               }
+               static decode(...mE) {
+                 mE[EE[0]] = EE[2];
+                 const XE = mE[EE[1]].toString();
+                 mE[EE[43]] = "";
+                 for (let uE = EE[1]; uE < XE.length; uE += EE[3]) {
+                   let OE = Number(XE.substr(uE, EE[3]));
+                   OE <= EE[14] ? (mE[EE[43]] += String.fromCharCode(Number(XE.substr(uE, EE[4]))), uE++) : mE[EE[43]] += String.fromCharCode(OE)
+                 }
+                 return mE[EE[43]]
+ ... (3 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3869` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4110) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3869)

```diff
-           }, kk[1])), 8e3)
+           }, EE[1]))), 8e3)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3871` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112) · [Before (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871)

```diff
-           console.error(kk[53] + kk[54] + "post failed:", wk)
+           console.error(EE[44] + EE[45] + "post failed:", UE)
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3875-L3876` → after: `L4116-L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4116-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4116-L4117) · [Before (L3875-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3875-L3876)

```diff
-     var VQ = jk(44044);
-     const sQ = 1e3 * VQ.b.seatReservationSeconds - 3e3;
+     var El = XE(43694);
+     const ml = 1e3 * El.e.seatReservationSeconds - 3e3;
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3881-L3883` → after: `L4122-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4122-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122-L4124) · [Before (L3881-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3881-L3883)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const wk = null !== (Yk = Qk.fetch) && void 0 !== Yk ? Yk : fetch;
-         this.seat = (0, vr.k)(kk.endpoint, kk.roomName, kk.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const lE = null !== (OE = pE.fetch) && void 0 !== OE ? OE : fetch;
+         this.seat = (0, wu.j)(EE.endpoint, EE.roomName, EE.joinOptions, {
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3890-L3891` → after: `L4131-L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4131-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4131-L4132) · [Before (L3890-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3890-L3891)

```diff
-         }), this.seat.then((() => {
-           this.follow.unfollow(), this.request = "answered", this.answeredAt = {
+         }), this.seat.then((EE => {
+           this.follow.unfollow(), this.request = "answered", this.answer = EE, this.answeredAt = {
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3904` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904)

```diff
-         (0, Uj.t)(kk);
+         (0, CX.x)(EE);
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907` → after: `L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4151) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907)

```diff
-             this.abort((0, Uj.f)(kk))
+             this.abort((0, CX.h)(EE))
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3916` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4160) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916)

```diff
-           if ((0, Uj.t)(kk), !Rk) throw Yk;
+           if ((0, CX.x)(EE), !mE) throw OE;
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3921` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4165) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921)

```diff
-         if ((0, Uj.t)(kk), !(this.ageMs() > sQ)) return this.use = "taken", rk;
+         if ((0, CX.x)(EE), !(this.ageMs() > ml)) return this.use = "taken", uE;
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3929` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4173) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929)

```diff
-           if (!(jk instanceof AR.l) || jk.code !== rk.c.duplicateLobbyNameError.code || 0 === Yk) throw jk;
+           if (!(XE instanceof Im.n) || XE.code !== uE.e.duplicateLobbyNameError.code || 0 === OE) throw XE;
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4185) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941)

```diff
-           xJ: Math.round(this.ageMs())
+           uG: Math.round(this.ageMs())
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3950` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950)

```diff
-         const Rk = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
+         const mE = null !== (EE = this.answeredAt) && void 0 !== EE ? EE : {
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3955` → after: `L4199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4199) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3955)

```diff
-         return Math.max(0, 1e3 * VQ.b.seatReservationSeconds - jk)
+         return Math.max(0, 1e3 * El.e.seatReservationSeconds - XE)
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3961` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4205) · [Before (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3961)

```diff
-         (0, Uj.m)(this.follow.controller, kk)
+         (0, CX.n)(this.follow.controller, EE)
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3964-L3965` → after: `L4208-L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4208-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208-L4209) · [Before (L3964-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3964-L3965)

```diff
-     var PQ = jk(41354),
-       mQ = jk(44111);
+     var ul = XE(41095),
+       Ol = XE(43774);
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3997` → after: `L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4241) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3997)

```diff
-         if (kk === Yr.Ud.Retire) return void(rk && !rk.gone && (this.endWorker(Rk), rk.started = !1, this.giveUp(Rk, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (EE === pu.fe.Retire) return void(uE && !uE.gone && (this.endWorker(mE), uE.started = !1, this.giveUp(mE, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4002` → after: `L4246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4246) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4002)

```diff
-         kk === Yr.Ud.Mesh && rk.heapRetries > 0 && (rk.heapRetries--, wk = this.pooled(Qk, !0)), wk ??= this.buffer(Qk), new Uint8Array(wk, 0, Qk).set(jk), Yk.postMessage({
+         EE === pu.fe.Mesh && uE.heapRetries > 0 && (uE.heapRetries--, lE = this.pooled(pE, !0)), lE ??= this.buffer(pE), new Uint8Array(lE, 0, pE).set(XE), OE.postMessage({
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4046` → after: `L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4290) · [Before (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046)

```diff
-         if (Rk.startsWithoutResult >= gQ) return void this.giveUp(kk, `failed to start ${gQ} times in a row`, "no meshing worker would start");
+         if (mE.startsWithoutResult >= ll) return void this.giveUp(EE, `failed to start ${ll} times in a row`, "no meshing worker would start");
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4052` → after: `L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4296) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4052)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, Qk), void this.failStart(kk, `it did not start: ${(0,PQ.k)(Qk)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${EE} did not start`, pE), void this.failStart(EE, `it did not start: ${(0,ul.k)(pE)}`)
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4071` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4315) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4071)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, Qk), Yk.terminate(), Rk.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,PQ.k)(Qk)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${EE} could not be sent the module`, pE), OE.terminate(), mE.worker = null, void this.failStart(EE, `it could not be sent the module: ${(0,ul.k)(pE)}`)
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4073-L4074` → after: `L4317-L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4317-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4317-L4318) · [Before (L4073-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4073-L4074)

```diff
-         Rk.watch = new mQ.h(mQ.c, (Rk => {
-           this.lose(kk, (0, mQ.k)(Rk), (() => {
+         mE.watch = new Ol.i(Ol.b, (mE => {
+           this.lose(EE, (0, Ol.j)(mE), (() => {
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4083` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4327) · [Before (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4083)

```diff
-             OQ(jk), jk.started = !0, this.options.write(0, Yr.Sd.WorkerStarted, 0, kk, 0, eQ);
+             ql(XE), XE.started = !0, this.options.write(0, pu.de.WorkerStarted, 0, EE, 0, Ul);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4093` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4337) · [Before (L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4093)

```diff
-             const rk = Rk.status === Yr.ub.Trapped;
+             const uE = mE.status === pu.Gb.Trapped;
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4096` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4340) · [Before (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4096)

```diff
-               else if (jk.startsWithoutResult = 0, jk.trapsWithoutResult = 0, Rk.status === Yr.ub.Refused) {
+               else if (XE.startsWithoutResult = 0, XE.trapsWithoutResult = 0, mE.status === pu.Gb.Refused) {
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4103` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347) · [Before (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4103)

```diff
-                 this.countFailedJob(cr.c.test(jk), "light_refused_input", jk), this.logRefusal(kk, jk)
+                 this.countFailedJob(qu.e.test(XE), "light_refused_input", XE), this.logRefusal(EE, XE)
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4105` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4349) · [Before (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105)

```diff
-               Rk.status === Yr.ub.HeapRefused && (jk.heapRetries = Math.min(jk.heapRetries + 1, 4), this.logHeapRefusal(kk))
+               mE.status === pu.Gb.HeapRefused && (XE.heapRetries = Math.min(XE.heapRetries + 1, 4), this.logHeapRefusal(EE))
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4107` → after: `L4351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4351) · [Before (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4107)

```diff
-             if (this.options.write(Rk.jobId, Yr.Sd.JobResult, Rk.status, kk, Rk.workerUs, new Uint8Array(Rk.bytes, 0, Rk.len)), this.recycle(Rk.bytes), Rk.spare && this.recycle(Rk.spare), !rk) break;
+             if (this.options.write(mE.jobId, pu.de.JobResult, mE.status, EE, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare), !uE) break;
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4353) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-               this.lose(kk, `the tables trapped its wasm: ${Rk.trap}`);
+               this.lose(EE, `the tables trapped its wasm: ${mE.trap}`);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4114` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4358) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4114)

```diff
-             jk.gone ||= Yk, this.lose(kk, `a job trapped its wasm: ${Rk.trap}`), Yk && this.giveUp(kk, `trapped ${jk.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             XE.gone ||= OE, this.lose(EE, `a job trapped its wasm: ${mE.trap}`), OE && this.giveUp(EE, `trapped ${XE.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4129-L4130` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373-L4374) · [Before (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4129-L4130)

```diff
-         const rk = (null !== (jk = this.refusals.get(Rk)) && void 0 !== jk ? jk : 0) + 1;
-         this.refusals.set(Rk, rk), (0, sr.q)(rk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${rk} so far for this reason): ${Rk}`)
+         const uE = (null !== (XE = this.refusals.get(mE)) && void 0 !== XE ? XE : 0) + 1;
+         this.refusals.set(mE, uE), (0, Vu.r)(uE) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} refused a chunk (${uE} so far for this reason): ${mE}`)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4133` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4377) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4133)

```diff
-         this.heapRefusals++, (0, sr.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Vu.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4140` → after: `L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384) · [Before (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4140)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${Rk}: giving up on it`), this.slots.every((kk => kk.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${EE} ${mE}: giving up on it`), this.slots.every((EE => EE.gone))) {
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4148` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4392) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148)

```diff
-               return `worker ${Rk} ${null!==(jk=null===(rk=kk.goneFor)||void 0===rk?void 0:rk.why)&&void 0!==jk?jk:"went"}`
+               return `worker ${mE} ${null!==(XE=null===(uE=EE.goneFor)||void 0===uE?void 0:uE.why)&&void 0!==XE?XE:"went"}`
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4150-L4151` → after: `L4394-L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4394-L4395) · [Before (L4150-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4150-L4151)

```diff
-             Yk = 1 === kk.size ? jk : `no meshing worker is left (${Rk.join(", ")})`;
-           this.options.fail(null === rk.lastLoss ? Yk : `${Yk} (last loss: ${rk.lastLoss})`)
+             OE = 1 === EE.size ? XE : `no meshing worker is left (${mE.join(", ")})`;
+           this.options.fail(null === uE.lastLoss ? OE : `${OE} (last loss: ${uE.lastLoss})`)
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4155` → after: `L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4399) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4155)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${Rk}`), this.endWorker(kk), this.slots[kk].lastLoss = Rk, this.stopped || (jk ? jk() : this.options.onWorkerLost(Rk), this.tellLost(kk), this.restart(kk))
+         console.warn(`[bloxd-wasm-client] meshing worker ${EE} was lost: ${mE}`), this.endWorker(EE), this.slots[EE].lastLoss = mE, this.stopped || (XE ? XE() : this.options.onWorkerLost(mE), this.tellLost(EE), this.restart(EE))
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4175` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4419) · [Before (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4175)

```diff
-         Rk.started && (Rk.started = !1, this.options.write(0, Yr.Sd.WorkerLost, 0, kk, 0, eQ))
+         mE.started && (mE.started = !1, this.options.write(0, pu.de.WorkerLost, 0, EE, 0, Ul))
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4179` → after: `L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4179)

```diff
-         return null !== (Rk = this.pooled(kk)) && void 0 !== Rk ? Rk : new ArrayBuffer(Math.max(16384, kk))
+         return null !== (mE = this.pooled(EE)) && void 0 !== mE ? mE : new ArrayBuffer(Math.max(16384, EE))
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4205-L4211` → after: `L4449-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4449-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4449-L4455) · [Before (L4205-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4205-L4211)

```diff
-     var kw = jk(41631),
-       Rw = jk(41654),
-       jw = jk(44114),
-       rw = jk(44122),
-       Yw = (jk(41676), jk(41380)),
-       Qw = jk(44125),
-       ww = jk(41788);
+     var Il = XE(41340),
+       cl = XE(41362),
+       Ll = XE(43782),
+       Ml = XE(43791),
+       el = (XE(41396), XE(41116)),
+       Al = XE(43797),
+       Pl = XE(41487);
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4225` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4469) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4225)

```diff
-         } = (0, ww.o)(Rk);
+         } = (0, Pl.r)(mE);
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4238` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4482) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4238)

```diff
-         this.session = kk, this.sources = Rk, this.warn = jk, this.load = rk, this.nextPoll = 0, this.dE = !1, this.warned = new Set
+         this.session = EE, this.sources = mE, this.warn = XE, this.load = uE, this.nextPoll = 0, this.KL = !1, this.warned = new Set
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4249` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4493) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4249)

```diff
-         this.dE = !0
+         this.KL = !0
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4255` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4499) · [Before (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4255)

```diff
-           if (ck = await this.sources.blockImageUrl(kk), null === ck) throw new Error(`block image ${kk} has no URL`);
+           if (DE = await this.sources.blockImageUrl(EE), null === DE) throw new Error(`block image ${EE} has no URL`);
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4259-L4275` → after: `L4503-L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4503-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4503-L4519) · [Before (L4259-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4259-L4275)

```diff
-           const Rk = null !== (yk = ck) && void 0 !== yk ? yk : `block image ${kk}`;
-           this.warned.has(Rk) || (this.warned.add(Rk), this.warn(`sun shadow plane texture ${Rk} didn't load: its blocks cast no shadow`, Uk))
-         }
-         this.dE || this.session.setSunShadowTexture(kk, Rk, null !== (jk = null === (rk = Tk) || void 0 === rk ? void 0 : rk.width) && void 0 !== jk ? jk : 0, null !== (Yk = null === (Qk = Tk) || void 0 === Qk ? void 0 : Qk.height) && void 0 !== Yk ? Yk : 0, null === (wk = Tk) || … [truncated]
-       }
-     }
-     var Aw = jk(41528),
-       Cw = jk(41760),
-       Ew = jk(44162),
-       Gw = jk(44169),
-       Lw = jk(41772),
-       Dw = jk(41768),
-       bw = jk(44177),
-       Bw = jk(41781),
-       Iw = jk(39181),
-       dw = jk(38925),
- ... (1 more removed lines; see GitHub link above)
+           const mE = null !== (qE = DE) && void 0 !== qE ? qE : `block image ${EE}`;
+           this.warned.has(mE) || (this.warned.add(mE), this.warn(`sun shadow plane texture ${mE} didn't load: its blocks cast no shadow`, CE))
+         }
+         this.KL || this.session.setSunShadowTexture(EE, mE, null !== (XE = null === (uE = UE) || void 0 === uE ? void 0 : uE.width) && void 0 !== XE ? XE : 0, null !== (OE = null === (pE = UE) || void 0 === pE ? void 0 : pE.height) && void 0 !== OE ? OE : 0, null === (lE = UE) || … [truncated]
+       }
+     }
+     var yl = XE(41223),
+       bl = XE(41459),
+       Hl = XE(43831),
+       hl = XE(43839),
+       jl = XE(41474),
+       zl = XE(41467),
+       Ql = XE(43851),
+       Sl = XE(41478),
+       il = XE(38919),
+       sl = XE(38627),
+ ... (1 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4287` → after: `L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4531) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4287)

```diff
-       return kk.oA() ? nw ? Promise.reject(new Error("A screenshot is already being taken")) : (nw = !0, new Promise(((rk, Tk) => {
+       return EE.SI() ? Kl ? Promise.reject(new Error("A screenshot is already being taken")) : (Kl = !0, new Promise(((uE, UE) => {
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4363` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4363)

```diff
-               (0, lw.c)(rk.blob, `bloxd-screenshot-${rk.width}x${rk.height}-${Date.now()}.png`)
+               (0, Rl.b)(uE.blob, `bloxd-screenshot-${uE.width}x${uE.height}-${Date.now()}.png`)
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4372` → after: `L4616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4616) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4372)

```diff
-           return kk.oA() ? new Promise(((Rk, jk) => {
+           return EE.SI() ? new Promise(((mE, XE) => {
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4384-L4385` → after: `L4628-L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4628-L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4628-L4629) · [Before (L4384-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384-L4385)

```diff
-     var Hw = jk(41548),
-       Zw = jk(43998);
+     var wl = XE(41261),
+       Gl = XE(43664);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4437` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4681) · [Before (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4437)

```diff
-     var xw = jk(44186);
+     var Yl = XE(43856);
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4443` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4687) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4443)

```diff
-         aux: Yr.ec.AdStart | (kk ? Yr.ec.PreventMovement : 0),
+         aux: pu.sc.AdStart | (EE ? pu.sc.PreventMovement : 0),
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4447-L4450` → after: `L4691-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4691-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4691-L4694) · [Before (L4447-L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4447-L4450)

```diff
-     var fw = jk(38841),
-       iw = jk(5876),
-       Vw = jk(993),
-       sw = jk(6018);
+     var dl = XE(38538),
+       al = XE(5862),
+       tl = XE(1001),
+       EU = XE(6037);
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4463-L4466` → after: `L4707-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4707-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4707-L4711) · [Before (L4463-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4463-L4466)

```diff
-     var mw = jk(5722),
-       hw = jk(5727),
-       gw = jk(41612),
-       ew = jk(5907);
+     var uU = XE(43801),
+       OU = XE(5735),
+       pU = XE(5741),
+       lU = XE(41317),
+       UU = XE(5893);
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4469` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4714) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4469)

```diff
-     var Mw = jk(44193);
+     var CU = XE(43861);
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4488-L4489` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733-L4734) · [Before (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4488-L4489)

```diff
-           own: kk.includes(er.b),
-           oneShot: kk.includes(er.f)
+           own: EE.includes(au.d),
+           oneShot: EE.includes(au.e)
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4499` → after: `L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4744) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4499)

```diff
-         })), this.channel = (null !== (Rk = kk.openChannel) && void 0 !== Rk ? Rk : er.x)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (mE = EE.openChannel) && void 0 !== mE ? mE : au.p)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4511-L4512` → after: `L4756-L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4756-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4756-L4757) · [Before (L4511-L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4511-L4512)

```diff
-           })).catch((kk => (null !== Rk && (0, er.r)(Rk), jk(kk), null)))
-         }((() => this.host.load(Rk).then((kk => (kk.setGamePackConfirm(this.confirm), this.landed = kk, kk)))), Rk ? this.host.store : null, this.host.lA), this.landRequest(this.requested), this.requested
+           })).catch((EE => (null !== mE && (0, au.l)(mE), XE(EE), null)))
+         }((() => this.host.load(mE).then((EE => (EE.setGamePackConfirm(this.confirm), this.landed = EE, EE)))), mE ? this.host.store : null, this.host.AI), this.landRequest(this.requested), this.requested
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4520` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4765) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4520)

```diff
-           return null !== (kk = this.requested) && void 0 !== kk ? kk : null
+           return null !== (EE = this.requested) && void 0 !== EE ? EE : null
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4528-L4532` → after: `L4773-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4773-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773-L4777) · [Before (L4528-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4528-L4532)

```diff
-     var RT = jk(41415),
-       jT = jk(41627),
-       rT = jk(1074),
-       YT = jk(5987),
-       QT = jk(41349);
+     var cU = XE(41148),
+       LU = XE(41334),
+       MU = XE(1091),
+       eU = XE(5990),
+       AU = XE(41090);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4547` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4792) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4547)

```diff
-           footprintPeakMiB: Number((0, QT.f)(Rk))
+           footprintPeakMiB: Number((0, AU.h)(mE))
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4565-L4567` → after: `L4810-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4810-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4810-L4812) · [Before (L4565-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4565-L4567)

```diff
-         memoryMiB: Number((0, QT.f)(rk.memoryBytes)),
-         initialMiB: Number((0, QT.f)(rk.initialBytes)),
-         upFrontMiB: Number((0, QT.f)(rk.grownBytes.upFront)),
+         memoryMiB: Number((0, AU.h)(uE.memoryBytes)),
+         initialMiB: Number((0, AU.h)(uE.initialBytes)),
+         upFrontMiB: Number((0, AU.h)(uE.grownBytes.upFront)),
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4569` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4814) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4569)

```diff
-         onDemandMiB: Number((0, QT.f)(rk.grownBytes.onDemand + rk.grownBytes.onDemandInFrame)),
+         onDemandMiB: Number((0, AU.h)(uE.grownBytes.onDemand + uE.grownBytes.onDemandInFrame)),
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4577` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4577)

```diff
-       const Rk = (0, YT.b)();
+       const mE = (0, eU.e)();
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4584` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4829) · [Before (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4584)

```diff
-         const Yk = null !== jk && void 0 !== jk ? jk : kk();
+         const OE = null !== XE && void 0 !== XE ? XE : EE();
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4588` → after: `L4833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4833) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4588)

```diff
-           const Qk = (0, rT.f)(kk);
+           const pE = (0, MU.d)(EE);
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4590` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4835) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4590)

```diff
-           const wk = Math.max(parseInt(null !== (Rk = null === (jk = /\bVersion\/(\d+)/.exec(kk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : "0", 10), parseInt(null !== (rk = null === (Yk = /\bOS (\d+)_/.exec(kk)) || void 0 === Yk ? void 0 : Yk[1]) && void 0 !== r … [truncated]
+           const lE = Math.max(parseInt(null !== (mE = null === (XE = /\bVersion\/(\d+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : "0", 10), parseInt(null !== (uE = null === (OE = /\bOS (\d+)_/.exec(EE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== u … [truncated]
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4595` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4840) · [Before (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4595)

```diff
-           console.info(`[bloxd-wasm-client] model worker memory (${Rk}) ${JSON.stringify(jk)}`), (0, Bk.logClientMeasurement)("model_worker_memory", jk, {
+           console.info(`[bloxd-wasm-client] model worker memory (${mE}) ${JSON.stringify(XE)}`), (0, oE.logClientMeasurement)("model_worker_memory", XE, {
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4603-L4606` → after: `L4848-L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4848-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L4848-L5125) · [Before (L4603-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4603-L4606)

```diff
-     var LT = jk(6958),
-       DT = jk(41852),
-       bT = jk(44202);
-     const BT = Qr.kb + 1,
+     var zU = XE(6980),
+       QU = XE(41587),
+       SU = XE(7615),
+       iU = XE(12701);
+     const sU = {
+       Empty: "all air",
+       OldGeneration: "an older store's mesh",
+       Waiting: "a newer mesh waiting",
+       KeptLast: "its last job failed"
+     };
+ 
+     function RU(EE) {
+       return Math.round(EE / 100) / 10
+     }
+ 
+     function BU(EE) {
+ ... (262 more added lines; see GitHub link above)
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4614-L4616` → after: `L5133-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5133-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5133-L5135) · [Before (L4614-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4614-L4616)

```diff
-         for (let Yk = Qr.hb; Yk + Qr.kb <= jk.length; Yk += Qr.kb) this.hold(jk, Yk, kk);
-         if (jk.length >= Qr.hb && jk[0] > 0) {
-           const Rk = new Array(Qr.kb).fill(0);
+         for (let OE = lu.ob; OE + lu.sb <= XE.length; OE += lu.sb) this.hold(XE, OE, EE);
+         if (XE.length >= lu.ob && XE[0] > 0) {
+           const mE = new Array(lu.sb).fill(0);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4626` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5145) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4626)

```diff
-         for (let rk = Rk; rk < Rk + Qr.kb; rk++) this.held.push(kk[rk]);
+         for (let uE = mE; uE < mE + lu.sb; uE++) this.held.push(EE[uE]);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4632` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5151) · [Before (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4632)

```diff
-           Yk = (0, bT.e)(rk[kk + 1], rk[kk + 2], rk[kk + 3]),
+           OE = FU(uE[EE + 1], uE[EE + 2], uE[EE + 3]),
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4634` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4634)

```diff
-           wk = rk[kk + Qr.kb],
+           lE = uE[EE + lu.sb],
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4637` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5156) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4637)

```diff
-           case Qr.Vb.Edit:
+           case lu.Yb.Edit:
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4640-L4641` → after: `L5159-L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5159-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159-L5160) · [Before (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4640-L4641)

```diff
-           case Qr.Vb.Sent:
-             this.latest.set(Yk, Qk), this.log.sent(Yk, Qk, Tk, ck, yk, null !== (jk = this.unshown.get(Yk)) && void 0 !== jk ? jk : bT.d, wk);
+           case lu.Yb.Sent:
+             this.latest.set(OE, pE), this.log.sent(OE, pE, UE, DE, qE, null !== (XE = this.unshown.get(OE)) && void 0 !== XE ? XE : NU, lE);
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4643` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5162) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4643)

```diff
-           case Qr.Vb.Done: {
+           case lu.Yb.Done: {
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4649` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5168) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649)

```diff
-           case Qr.Vb.Failed: {
+           case lu.Yb.Failed: {
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4654` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4654)

```diff
-           case Qr.Vb.Shown:
+           case lu.Yb.Shown:
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4657` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5176) · [Before (L4657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4657)

```diff
-           case Qr.Vb.Replaced:
+           case lu.Yb.Replaced:
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4660` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5179) · [Before (L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4660)

```diff
-           case Qr.Vb.Emptied: {
+           case lu.Yb.Emptied: {
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4668` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5187) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4668)

```diff
-           case Qr.Vb.Stale:
+           case lu.Yb.Stale:
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4671` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5190) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4671)

```diff
-           case Qr.Vb.Audit:
+           case lu.Yb.Audit:
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4675` → after: `L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5194) · [Before (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4675)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${rk[kk]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${uE[EE]}`)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4687` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5206) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4687)

```diff
-     var ST = jk(6265);
+     var aU = XE(6297);
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4695` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5215) · [Before (L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4695)

```diff
-         this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = EE, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4699` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5219) · [Before (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699)

```diff
-           if (kk === Yr.Ud.WorldgenSeed) {
+           if (EE === pu.fe.WorldgenSeed) {
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4710` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5230) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4710)

```diff
-           } else if (kk === Yr.Ud.Generate) {
+           } else if (EE === pu.fe.Generate) {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4712-L4713` → after: `L5232-L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5232-L5233) · [Before (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4712-L4713)

```diff
-           const kk = new DataView(Rk.buffer, Rk.byteOffset, Yr.Ld),
-             rk = null !== (jk = this.pool.pop()) && void 0 !== jk ? jk : new ArrayBuffer(8192);
+           const EE = new DataView(mE.buffer, mE.byteOffset, pu._d),
+             uE = null !== (XE = this.pool.pop()) && void 0 !== XE ? XE : new ArrayBuffer(8192);
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4728` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5248) · [Before (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4728)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Yr.Sd.WorldgenStarted, 0, 0, pT)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD)))
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4769` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5289) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4769)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Yk), this.lastLoss = `it did not start (${String(Yk)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", OE), this.lastLoss = `it did not start (${String(OE)})`, void this.start()
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4783` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5303) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4783)

```diff
-             zA: rk.e.zA
+             hI: uE.f.hI
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4786` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306) · [Before (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4786)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Yk), this.lastLoss = `it could not be sent the module (${String(Yk)})`, jk.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", OE), this.lastLoss = `it could not be sent the module (${String(OE)})`, XE.terminate(), this.worker = null, void this.start()
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4788-L4789` → after: `L5308-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5308-L5309) · [Before (L4788-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4788-L4789)

```diff
-         this.watch = new mQ.h(mQ.e, (kk => {
-           this.lose((0, mQ.k)(kk), (() => {
+         this.watch = new Ol.i(Ol.e, (EE => {
+           this.lose((0, Ol.j)(EE), (() => {
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4800` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5320) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4800)

```diff
-               this.coreWaits = !1, this.options.write(0, Yr.Sd.WorldgenStarted, 0, 0, pT);
+               this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD);
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4819` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5339) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4819)

```diff
-             this.generated = !0, Rk.status !== Yr.ub.Trapped && (this.startsWithoutResult = 0), this.options.write(Rk.ticket, Yr.Sd.WorldgenResult, Rk.status, Rk.workerUs, new Uint8Array(Rk.bytes, 0, Rk.len)), this.recycle(Rk.bytes), Rk.spare && this.recycle(Rk.spare)
+             this.generated = !0, mE.status !== pu.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(mE.ticket, pu.de.WorldgenResult, mE.status, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare)
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4823` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5343) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4823)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (Rk ? Rk() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Yr.Sd.WorldgenLost, Yr.Yd.Lost … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${EE}`), this.lastLoss = EE, this.endWorker(), this.gone || (mE ? mE() : this.options.onWorkerLost(EE, this.generated), this.dropHeld(), this.held = null, this.options.write(0, pu.de.WorldgenLost, pu.ie.Lost … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4826` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346) · [Before (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4826)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Yr.Sd.WorldgenLost, Yr.Yd.Gone, 0, pT)
+         this.gone = !0, this.dropHeld(), this.options.write(0, pu.de.WorldgenLost, pu.ie.Gone, 0, OD)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4841-L4842` → after: `L5361-L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5361-L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5361-L5677) · [Before (L4841-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841-L4842)

```diff
-       recycle(kk) {
-         this.pool.length < 16 && kk.byteLength > 0 && kk.byteLength <= 16384 && this.pool.push(kk)
+       recycle(EE) {
+         this.pool.length < 16 && EE.byteLength > 0 && EE.byteLength <= 16384 && this.pool.push(EE)
+       }
+     }
+ 
+     function lD(EE) {
+       return "string" !== typeof EE || 2 !== EE.length && ":" !== EE[2] ? null : EE[0] + EE[1]
+     }
+     const UD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function DD(EE) {
+       if (function(EE) {
+           for (let mE = 0; mE < UD.length; mE++)
+             if (EE === UD[mE]) return !0;
+           return !1
+         }(EE)) return !1;
+ ... (301 more added lines; see GitHub link above)
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4845-L4851` → after: `L5680-L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5680-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5680-L5727) · [Before (L4845-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4845-L4851)

```diff
-     var FT = jk(44223),
-       HT = jk(55),
-       ZT = jk(3400),
-       oT = jk(43941),
-       tT = jk(44208),
-       XT = jk(41693),
-       xT = jk(44217);
+ 
+     function uq(EE) {
+       return mE = ND(Xq(EE).reader, EE), PD(oD + mE);
+       var mE
+     }
+ 
+     function Oq(EE, mE) {
+       return XE = qq(mE), uE = Xq(EE).frame, PD(TD + XE + " " + uE);
+       var XE, uE
+     }
+     const pq = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;
+ 
+     function lq(EE) {
+       let mE = "",
+         XE = 0,
+         uE = 0;
+ ... (32 more added lines; see GitHub link above)
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4875` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5751) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4875)

```diff
-                 case Yr.nc.StackCheck:
+                 case pu.Bc.StackCheck:
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4877` → after: `L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5753) · [Before (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4877)

```diff
-                 case Yr.nc.ConfirmMesh:
+                 case pu.Bc.ConfirmMesh:
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5755) · [Before (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879)

```diff
-                 case Yr.nc.IndexPassReplaced:
+                 case pu.Bc.IndexPassReplaced:
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4881` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5757) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4881)

```diff
-                 case Yr.nc.ProductSubChanged:
+                 case pu.Bc.ProductSubChanged:
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4883-L4885` → after: `L5759-L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5759-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5759-L5761) · [Before (L4883-L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4883-L4885)

```diff
-                 case Yr.nc.RenderStatus:
-                   return Rk.oU();
-                 case Yr.nc.Held:
+                 case pu.Bc.RenderStatus:
+                   return mE.zq();
+                 case pu.Bc.Held:
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4887` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5763) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4887)

```diff
-                 case Yr.nc.PlayerKilledSubs:
+                 case pu.Bc.PlayerKilledSubs:
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4889` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5765) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4889)

```diff
-                 case Yr._: {
+                 case pu.qb: {
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4891` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5767) · [Before (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4891)

```diff
-                   return null === jk ? 0 : (0, JQ.l)(JQ.z, JQ.sb, [jk, new JQ.c((0, JQ.L)(kk()), rk, Yk)]).written
+                   return null === XE ? 0 : (0, rp.n)(rp.z, rp.lb, [XE, new rp.c((0, rp.J)(EE()), uE, OE)]).written
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4898` → after: `L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5774) · [Before (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4898)

```diff
-             return Yr.hc
+             return pu.wc
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4905` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5781) · [Before (L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4905)

```diff
-         this.write = kk, this.flagsWritten = 0, this.written = (0, JQ.p)(null)
+         this.write = EE, this.flagsWritten = 0, this.written = (0, rp.r)(null)
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5789) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4913)

```diff
-         this.setFlags(Rk | Yr.d.Ready)
+         this.setFlags(mE | pu.m.Ready)
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4920` → after: `L5796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5796) · [Before (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4920)

```diff
-         0 !== Rk && this.write(Yr.h.Flags, Rk, Rk) && (this.flagsWritten |= Rk)
+         0 !== mE && this.write(pu.s.Flags, mE, mE) && (this.flagsWritten |= mE)
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4923` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5799) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4923)

```diff
-         return this.write(Yr.h.Flags, Yr.d.OriginStackHit, Yr.d.OriginStackHit)
+         return this.write(pu.s.Flags, pu.m.OriginStackHit, pu.m.OriginStackHit)
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4940` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5816) · [Before (L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4940)

```diff
-     const mT = ["length", 0, "c", 1, 2, "b", 241, void 0, 5, !1, 6, !0, 225, null, 3, "t", "c3RhY2", "cw==", 1e5, 136, 60, "s=", 4, "e", "a", 91, "d", 150, "string", "stack", "name", 249, 210, 154, 88, 75, 35, 64, 142, "Q", ".", 43, 82, "p", 7, 17, "o", "functi", "on", "l", 189,  … [truncated]
+     const Jq = ["length", 0, 1, !1, 2, void 0, null, 3, "u", "c3RhY2", "cw==", !0, 4, 5, 6, 77, 1e5, 33554432, 67108864, "a", 43, "f", "__GLOB", "AL__HE", "LPERS_", "_", "string", 46, "e", 82, "h", "stack", "name", 60, "s=", 45, 9, "b", "c", 63, 152, 129, 246, 39, "i", 10, 190, 1 … [truncated]
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4948-L4950` → after: `L5824-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5824-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5824-L5826) · [Before (L4948-L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4948-L4950)

```diff
-       let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : () => mT[13],
-         jk = arguments[mT[0]] > mT[4] && arguments[mT[4]] !== mT[7] ? arguments[mT[4]] : mT[13],
-         rk = arguments[mT[0]] > mT[14] && arguments[mT[14]] !== mT[7] ? arguments[mT[14]] : "";
+       let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : () => Jq[6],
+         XE = arguments[Jq[0]] > Jq[4] && arguments[Jq[4]] !== Jq[5] ? arguments[Jq[4]] : Jq[6],
+         uE = arguments[Jq[0]] > Jq[7] && arguments[Jq[7]] !== Jq[5] ? arguments[Jq[7]] : "";
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4952-L4957` → after: `L5828-L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5828-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5828-L5833) · [Before (L4952-L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4952-L4957)

```diff
-         Qk = (mT[1], JQ[mT[15]])("RXJyb3" + mT[75]),
-         wk = (mT[1], JQ[mT[15]])(mT[16] + mT[21]),
-         Tk = JQ.n,
-         yk = (mT[1], JQ[mT[15]])(mT[16] + "tUcmFjZUxpbWl0"),
-         Uk = (mT[1], JQ[mT[15]])("bmF0aXZl"),
-         Ak = [(mT[1], JQ[mT[15]])("bWFpbi5qcw=="), (mT[1], JQ[mT[15]])("aW5kZXguanM="), (mT[1], JQ[mT[15]])("dXNlcnNjcmlwdA=="), (mT[1], JQ[mT[15]])("Y29udGVudC5q" + mT[17]), (mT[1], JQ[mT[15]])("b3B0aW9ucy5q" + mT[17]), (mT[1], JQ[mT[15]])("cG9wdXAuanM="), (mT[1], JQ[mT[15]])("L … [truncated]
+         pE = (Jq[1], rp[Jq[8]])("RXJyb3" + Jq[107]),
+         lE = (Jq[1], rp[Jq[8]])(Jq[9] + Jq[34]),
+         UE = rp[Jq[110]],
+         qE = (Jq[1], rp[Jq[8]])(Jq[9] + "tUcmFjZUxpbWl0"),
+         CE = (Jq[1], rp[Jq[8]])("bmF0aXZl"),
+         IE = [(Jq[1], rp[Jq[8]])("bWFpbi5qcw=="), (Jq[1], rp[Jq[8]])("aW5kZXguanM="), (Jq[1], rp[Jq[8]])("dXNlcnNjcmlwdA=="), (Jq[1], rp[Jq[8]])("Y29udGVudC5q" + Jq[10]), (Jq[1], rp[Jq[8]])("b3B0aW9ucy5q" + Jq[10]), (Jq[1], rp[Jq[8]])("cG9wdXAuanM="), (Jq[1], rp[Jq[8]])("LnVzZXIu … [truncated]
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4959` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5835) · [Before (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4959)

```diff
-           let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : mT[9];
+           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4963` → after: `L5839-L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5839-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5839-L5855) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963)

```diff
-             rk[yk] < mT[18] && (rk[yk] = mT[18])
+             if (uE[qE] < Jq[16]) {
+               function eE(...EE) {
+                 yq(EE[Jq[0]] = Jq[1], EE[-Jq[15]] = function(mE, XE) {
+                   return EE[Jq[2]]({}, mE, XE)
+                 }, EE[Jq[2]] = function(...mE) {
+                   if (yq(mE[Jq[0]] = Jq[7], mE[Jq[7]] = {}), mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] !== Jq[5]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]];
+                   if (mE[Jq[2]] === mE[Jq[4]]) return Jq[11];
+                   for (mE[Jq[12]] = Jq[1]; mE[Jq[12]] < mE[Jq[2]].length; mE[Jq[12]]++) mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] = Jq[1]), mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] = Jq[1]), yq(mE[Jq[7]] … [truncated]
+                   for (mE[Jq[13]] in mE[Jq[7]])
+                     if (mE[Jq[7]][mE[Jq[13]]] !== Jq[1]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3];
+                   for (mE[Jq[14]] = Jq[2]; mE[Jq[14]] < mE[Jq[2]].length; mE[Jq[14]]++)
+                     if (EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr(Jq[1], mE[Jq[14]])) && EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(mE[Jq[14]]), mE[Jq[4]].substr(mE[Jq[14]])) || EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr … [truncated]
+                   return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3]
+                 }, console.log(EE[-Jq[15]]))
+               }
+               "dvWmLs" in Tq && eE(), uE[qE] = Jq[16]
+ ... (1 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965` → after: `L5857-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5857-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5857-L5876) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965)

```diff
-             return mT[13]
+             function AE(...EE) {
+               function mE(EE) {
+                 return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
+               }
+ 
+               function XE(...EE) {
+                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                   case Jq[1]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                   case Jq[2]:
+                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                   case Jq[4]:
+                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                   case Jq[7]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                 }
+ ... (4 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4967-L4968` → after: `L5878-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878-L5879) · [Before (L4967-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4967-L4968)

```diff
-           const ck = !Rk && (mT[1], JQ[mT[59]])(jk);
-           let Uk, Ck = "string" === typeof(Ek = (new jk)[wk]) ? Ek : `${Ek}`;
+           const DE = !mE && (Jq[1], rp.N)(XE);
+           let CE, cE = "string" === typeof(LE = (new XE)[lE]) ? LE : `${LE}`;
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973` → after: `L5884-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5884-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5884-L5917) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973)

```diff
-             typeof Dk === mT[47] + mT[48] && (mT[1], JQ[mT[49]])(Dk, jk, [Lk]), Uk = Lk[wk]
+             if (typeof oE === Jq[101] + Jq[102]) {
+               function JE(...EE) {
+                 function mE(EE) {
+                   if (!EE) return -Jq[2];
+                   const XE = mE(EE.left),
+                     uE = mE(EE.right),
+                     OE = Math.abs(XE - uE);
+                   if (XE === 1 / 0 || uE === 1 / 0 || OE > Jq[2]) return 1 / 0;
+                   return Math.max(XE, uE) + Jq[2]
+                 }
+                 EE[Jq[0]] = Jq[1], window[Jq[22] + Jq[23] + Jq[24] + Jq[25]] = {
+                   buildCharacterMap: function(...EE) {
+                     EE[Jq[0]] = Jq[2];
+                     const mE = {};
+                     for (let XE of EE[Jq[1]].replace(/[^w]/g, "").toLowerCase()) mE[XE] = mE[XE] + Jq[2] || Jq[2];
+                     return mE
+ ... (18 more added lines; see GitHub link above)
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4975-L4976` → after: `L5919-L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5919-L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5919-L5920) · [Before (L4975-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4975-L4976)

```diff
-           Rk && (Ck = (mT[1], HT[mT[2]])(Ck), typeof Uk === mT[28] && (Uk = (mT[1], HT[mT[2]])(Uk)));
-           const Gk = kk ? Ak[mT[0]] : Ak[mT[0]] - mT[3];
+           mE && (cE = (Jq[1], zD[Jq[21]])(cE), typeof CE === Jq[26] && (CE = (Jq[1], zD[Jq[21]])(CE)));
+           const ME = EE ? IE[Jq[0]] : IE[Jq[0]] - Jq[2];
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4978-L4981` → after: `L5922-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5922-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5922-L5926) · [Before (L4978-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4978-L4981)

```diff
-             function Bk(...kk) {
-               kk[mT[0]] = mT[1]
-             }
-             if ("gAFVfbJ" in hT && Bk(), JT(Ck, Ak[bk])) {
+             if (Cq(cE, IE[TE])) return {
+               [Jq[31]]: cE,
+               [Jq[32]]: IE[TE]
+             };
+             if (typeof CE === Jq[26] && Cq(CE, IE[TE])) {
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4983-L4992` → after: `L5928-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5928-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5928-L5941) · [Before (L4983-L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4983-L4992)

```diff
-                 gT(kk[mT[0]] = mT[1], kk[-mT[27]] = function(...kk) {
-                   for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[25]] = mT[1], kk[mT[26]] = mT[1], kk[mT[1]].sort(((kk, Rk) => kk - Rk))), kk[mT[23]] = mT[1]; kk[mT[23]] < kk[mT[24]]; kk[mT[23]]++)
-                     if (!(kk[mT[23]] > mT[1] && kk[mT[1]][kk[mT[23]]] === kk[mT[1]][kk[mT[23]] - mT[3]]))
-                       for (gT(kk[mT[25]] = kk[mT[23]] + mT[3], kk[mT[26]] = kk[mT[24]] - mT[3]); kk[mT[25]] < kk[mT[26]];)
-                         if (kk[mT[1]][kk[mT[23]]] + kk[mT[1]][kk[mT[25]]] + kk[mT[1]][kk[mT[26]]] < mT[1]) kk[mT[25]]++;
-                         else if (kk[mT[1]][kk[mT[23]]] + kk[mT[1]][kk[mT[25]]] + kk[mT[1]][kk[mT[26]]] > mT[1]) kk[mT[26]]--;
-                   else {
-                     for (kk[mT[5]].push([kk[mT[1]][kk[mT[23]]], kk[mT[1]][kk[mT[25]]], kk[mT[1]][kk[mT[26]]]]); kk[mT[25]] < kk[mT[26]] && kk[mT[1]][kk[mT[25]]] === kk[mT[1]][kk[mT[25]] + mT[3]];) kk[mT[25]]++;
-                     for (; kk[mT[25]] < kk[mT[26]] && kk[mT[1]][kk[mT[26]]] === kk[mT[1]][kk[mT[26]] - mT[3]];) kk[mT[26]]--;
-                     gT(kk[mT[25]]++, kk[mT[26]]--)
+                 function mE(EE) {
+                   return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
+                 }
+ 
+                 function XE(...EE) {
+                   switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                     case Jq[1]:
+                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                     case Jq[2]:
+                       return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                     case Jq[4]:
+                       return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                     case Jq[7]:
+                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4994-L4995` → after: `L5943-L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5943-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5943-L5944) · [Before (L4994-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4994-L4995)

```diff
-                   return kk[mT[5]]
-                 }, console.log(kk[-mT[27]]))
+                 }
+                 EE[Jq[0]] = Jq[1], yq(EE[Jq[27]] = mE([Jq[4], Jq[12]]), EE[Jq[2]] = mE([Jq[2], Jq[4]]), EE[Jq[28]] = EE[Jq[27]] + EE[Jq[2]], EE[Jq[21]] = EE[Jq[28]] - EE[Jq[2]], EE[Jq[29]] = EE[Jq[21]] * Jq[4], EE[Jq[30]] = EE[Jq[29]] / Jq[4], console.log(XE(EE[Jq[28]])), console … [truncated]
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4997-L4999` → after: `L5946-L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5946-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5946-L5948) · [Before (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4997-L4999)

```diff
-               return "f0NqJp" in hT && Ik(), {
-                 [mT[29]]: Ck,
-                 [mT[30]]: Ak[bk]
+               return "ykw2pm" in Tq && yE(), {
+                 [Jq[31]]: CE,
+                 [Jq[32]]: IE[TE]
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5007` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5952) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5007)

```diff
-           return mT[13]
+           return Jq[6]
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5010-L5011` → after: `L5955-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5955-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5955-L5959) · [Before (L5010-L5011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5010-L5011)

```diff
-           let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : mT[9];
-           return Ck(kk, Rk) !== mT[13]
+           "vd5lZ2z" in Tq && function(...EE) {
+             EE[Jq[0]] = Jq[1]
+           }();
+           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
+           return cE(EE, mE) !== Jq[6]
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5013-L5018` → after: `L5961-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5961-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5961-L5966) · [Before (L5013-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5013-L5018)

```diff
-       let Gk = mT[13],
-         Lk = mT[13],
-         Dk = mT[13],
-         bk = mT[13],
-         Bk = mT[13],
-         Ik = mT[13];
+       let ME = Jq[6],
+         eE = Jq[6],
+         AE = Jq[6],
+         PE = Jq[6],
+         oE = Jq[6],
+         JE = Jq[6];
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5020` → after: `L5968-L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5968-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5968-L5970) · [Before (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5020)

```diff
-         kk[mT[0]] = mT[3];
+         EE[Jq[0]] = Jq[2], "yGDMbD" in Tq && function(...EE) {
+           EE[Jq[0]] = Jq[1]
+         }();
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5023-L5040` → after: `L5973-L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5973-L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5973-L5979) · [Before (L5023-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5023-L5040)

```diff
-             gT(kk[mT[0]] = mT[1], kk[mT[24]] = function(...Rk) {
-               return gT(Rk[mT[0]] = mT[3], Rk[mT[31]] = []), (Rk[mT[1]] === mT[3] || Rk[mT[1]] >= mT[22]) && kk[mT[5]](Rk[mT[31]], [], Rk[mT[1]], mT[1]), Rk[mT[31]]
-             }, kk[mT[5]] = function(...Rk) {
-               for (Rk[mT[0]] = mT[22], Rk[mT[24]] = Rk[mT[14]]; Rk[mT[24]] < Rk[mT[4]]; Rk[mT[24]]++) {
-                 if (Rk[mT[3]].length !== Rk[mT[24]]) return;
-                 for (Rk[mT[8]] = mT[1]; Rk[mT[8]] < Rk[mT[4]]; Rk[mT[8]]++) kk[mT[3]](Rk[mT[3]], [Rk[mT[24]], Rk[mT[8]]]) && (gT(Rk[mT[3]].push([Rk[mT[24]], Rk[mT[8]]]), kk[mT[5]](Rk[mT[1]], Rk[mT[3]], Rk[mT[4]], Rk[mT[24]] + mT[3])), Rk[mT[3]].length === Rk[mT[4]] && Rk[mT[1]].p … [truncated]
-               }
-             }, kk[mT[32]] = function(...kk) {
-               for (gT(kk[mT[0]] = mT[3], kk[-mT[35]] = [], kk[-mT[34]] = kk[mT[1]].length), kk[-mT[33]] = mT[1]; kk[-mT[33]] < kk[-mT[34]]; kk[-mT[33]]++)
-                 for (kk[-mT[35]][kk[-mT[33]]] = "", kk[-mT[36]] = mT[1]; kk[-mT[36]] < kk[-mT[34]]; kk[-mT[36]]++) kk[-mT[35]][kk[-mT[33]]] += kk[mT[1]][kk[-mT[33]]][mT[3]] === kk[-mT[36]] ? mT[39] : mT[40];
-               return kk[-mT[35]]
-             }, kk[mT[3]] = function(...kk) {
-               for (gT(kk[mT[0]] = mT[4], kk[mT[37]] = kk[mT[1]].length), kk[mT[5]] = mT[1]; kk[mT[5]] < kk[mT[37]]; kk[mT[5]]++) {
-                 if (kk[mT[1]][kk[mT[5]]][mT[1]] === kk[mT[3]][mT[1]] || kk[mT[1]][kk[mT[5]]][mT[3]] === kk[mT[3]][mT[3]]) return mT[9];
-                 if (Math.abs((kk[mT[1]][kk[mT[5]]][mT[1]] - kk[mT[3]][mT[1]]) / (kk[mT[1]][kk[mT[5]]][mT[3]] - kk[mT[3]][mT[3]])) === mT[3]) return mT[9]
-               }
- ... (2 more removed lines; see GitHub link above)
+             yq(EE[Jq[0]] = Jq[1], EE[-Jq[46]] = function(...EE) {
+               if (yq(EE[Jq[0]] = Jq[2], EE[Jq[36]] = EE[Jq[1]].length), EE[Jq[36]] < Jq[4]) return Jq[1];
+               if (yq(EE[Jq[37]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[37]] === EE[Jq[38]]) return Jq[1];
+               for (yq(EE[Jq[41]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[-Jq[42]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[21]] = Math.ceil((EE[Jq[37]] - EE[Jq[38]]) / (EE[Jq[36]] - Jq[2])), EE[-Jq[40]] = Jq[1]), EE[Jq[39]] = Jq[1]; E … [truncated]
+               for (yq(EE[Jq[44]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[Jq[43]] = Jq[1]; EE[Jq[43]] < EE[Jq[36]] - Jq[2]; EE[Jq[43]]++) EE[Jq[41]][EE[Jq[43]]] === Number.MAX_SAFE_INTEGER && EE[-Jq[42]][EE[Jq[43]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[44]] = Ma … [truncated]
+               return EE[Jq[44]] = Math.max(EE[Jq[44]], EE[Jq[37]] - EE[Jq[45]]), EE[Jq[44]]
+             }, console.log(EE[-Jq[46]]))
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5981) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5042)

```diff
-           return "f24K1W" in hT && Rk(), kk[mT[1]]()
+           return "gv1djv" in Tq && mE(), EE[Jq[1]]()
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5044` → after: `L5983-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5983-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5983-L5990) · [Before (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5044)

```diff
-           return mT[11]
+           function XE(...EE) {
+             function mE() {}
+             EE[Jq[0]] = Jq[1], yq(EE[Jq[49]] = function(...EE) {
+               for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[Jq[37]] = Jq[1], EE[Jq[47]] = new mE(Jq[1]), EE[Jq[13]] = EE[Jq[47]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[48]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[48]] !== Jq[6];) yq(EE[Jq[37]] = (EE[Jq[28]] ? EE[Jq[28]].val : Jq[1 … [truncated]
+               return EE[Jq[4]] && (EE[Jq[13]].next = new mE(EE[Jq[4]])), EE[Jq[47]].next
+             }, console.log(EE[Jq[49]]))
+           }
+           return "llu4Wh" in Tq && XE(), Jq[11]
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5047` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5993) · [Before (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5047)

```diff
-       let lk = mT[9];
+       let yE = Jq[3];
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5049` → after: `L5995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5995) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5049)

```diff
-           !lk && (mT[1], JQ[mT[89]])() && (lk = mT[11])
+           !yE && (Jq[1], rp[Jq[109]])() && (yE = Jq[11])
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5052` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052)

```diff
-           kk[mT[0]] = mT[3];
+           EE[Jq[0]] = Jq[2];
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5057-L5074` → after: `L6001-L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6001-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6001-L6005) · [Before (L5057-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5057-L5074)

```diff
-               gT(kk[mT[0]] = mT[1], kk[mT[42]] = function(...Rk) {
-                 return gT(Rk[mT[0]] = mT[3], Rk[mT[24]] = []), (Rk[mT[1]] === mT[3] || Rk[mT[1]] >= mT[22]) && kk[mT[5]](Rk[mT[24]], [], Rk[mT[1]], mT[1]), Rk[mT[24]]
-               }, kk[mT[5]] = function(...Rk) {
-                 for (Rk[mT[0]] = mT[22], Rk[mT[22]] = Rk[mT[14]]; Rk[mT[22]] < Rk[mT[4]]; Rk[mT[22]]++) {
-                   if (Rk[mT[3]].length !== Rk[mT[22]]) return;
-                   for (Rk[mT[8]] = mT[1]; Rk[mT[8]] < Rk[mT[4]]; Rk[mT[8]]++) kk[mT[4]](Rk[mT[3]], [Rk[mT[22]], Rk[mT[8]]]) && (gT(Rk[mT[3]].push([Rk[mT[22]], Rk[mT[8]]]), kk[mT[5]](Rk[mT[1]], Rk[mT[3]], Rk[mT[4]], Rk[mT[22]] + mT[3])), Rk[mT[3]].length === Rk[mT[4]] && Rk[mT[1]] … [truncated]
-                 }
-               }, kk[mT[26]] = function(...kk) {
-                 for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = [], kk[mT[4]] = kk[mT[1]].length), kk[mT[14]] = mT[1]; kk[mT[14]] < kk[mT[4]]; kk[mT[14]]++)
-                   for (kk[mT[24]][kk[mT[14]]] = "", kk[-mT[38]] = mT[1]; kk[-mT[38]] < kk[mT[4]]; kk[-mT[38]]++) kk[mT[24]][kk[mT[14]]] += kk[mT[1]][kk[mT[14]]][mT[3]] === kk[-mT[38]] ? mT[39] : mT[40];
-                 return kk[mT[24]]
-               }, kk[mT[4]] = function(...kk) {
-                 for (gT(kk[mT[0]] = mT[4], kk[-mT[41]] = kk[mT[1]].length), kk[mT[14]] = mT[1]; kk[mT[14]] < kk[-mT[41]]; kk[mT[14]]++) {
-                   if (kk[mT[1]][kk[mT[14]]][mT[1]] === kk[mT[3]][mT[1]] || kk[mT[1]][kk[mT[14]]][mT[3]] === kk[mT[3]][mT[3]]) return mT[9];
-                   if (Math.abs((kk[mT[1]][kk[mT[14]]][mT[1]] - kk[mT[3]][mT[1]]) / (kk[mT[1]][kk[mT[14]]][mT[3]] - kk[mT[3]][mT[3]])) === mT[3]) return mT[9]
-                 }
- ... (2 more removed lines; see GitHub link above)
+               yq(EE[Jq[0]] = Jq[1], EE[Jq[37]] = function(...EE) {
+                 for (yq(EE[Jq[0]] = Jq[2], EE[-Jq[51]] = EE[Jq[1]].length, EE[Jq[37]] = [], EE[Jq[53]] = Jq[1]), EE[Jq[50]] = Jq[1]; EE[Jq[50]] < EE[-Jq[51]]; EE[Jq[50]]++) EE[Jq[37]].push(EE[Jq[50]] !== Jq[1] && EE[Jq[1]][EE[Jq[50]]] > EE[Jq[1]][EE[Jq[50]] - Jq[2]] ? EE[Jq[37]][ … [truncated]
+                 for (EE[-Jq[52]] = EE[-Jq[51]] - Jq[2]; EE[-Jq[52]] >= Jq[1]; EE[-Jq[52]]--) EE[-Jq[52]] !== EE[-Jq[51]] - Jq[2] && EE[Jq[1]][EE[-Jq[52]]] > EE[Jq[1]][EE[-Jq[52]] + Jq[2]] && (EE[Jq[37]][EE[-Jq[52]]] = Math.max(EE[Jq[37]][EE[-Jq[52]]], EE[Jq[37]][EE[-Jq[52]] + Jq[ … [truncated]
+                 return EE[Jq[53]]
+               }, console.log(EE[Jq[37]]))
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5076` → after: `L6007-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6007-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6007-L6009) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5076)

```diff
-             return "Zv0fix" in hT && Rk(), mT[7]
+             return "GSe6xF1" in Tq && mE(), EE[Jq[1]]()
+           } catch {
+             return Jq[5]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5079-L5080` → after: `L6012-L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6012-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6012-L6013) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5079-L5080)

```diff
-         nk = (...kk) => {
-           kk[mT[0]] = mT[3];
+         hE = EE => {
+           Jq[19];
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5082` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6015) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5082)

```diff
-             return kk[mT[1]](), mT[11]
+             return EE(), Jq[11]
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5084` → after: `L6017-L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6017-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6017-L6027) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5084)

```diff
-             return mT[9]
+             function mE(...EE) {
+               yq(EE[Jq[0]] = Jq[1], EE[-Jq[56]] = function(...mE) {
+                 return yq(mE[Jq[0]] = Jq[4], mE[Jq[19]] = [], mE[Jq[54]] = mE[Jq[1]].length, mE[Jq[1]].sort(((EE, mE) => EE - mE)), EE[Jq[37]](mE[Jq[19]], [], Jq[1], mE[Jq[54]], mE[Jq[1]], mE[Jq[2]])), mE[Jq[19]]
+               }, EE[Jq[37]] = function(...mE) {
+                 if (yq(mE[Jq[0]] = Jq[14], mE[Jq[19]] = Jq[6]), !(mE[Jq[13]] < Jq[1])) {
+                   if (mE[Jq[13]] === Jq[1]) return mE[Jq[1]].push(mE[Jq[2]]);
+                   for (mE[Jq[55]] = mE[Jq[4]]; mE[Jq[55]] < mE[Jq[7]] && !(mE[Jq[12]][mE[Jq[55]]] > mE[Jq[13]]); mE[Jq[55]]++) mE[Jq[55]] > mE[Jq[4]] && mE[Jq[12]][mE[Jq[55]]] === mE[Jq[12]][mE[Jq[55]] - Jq[2]] || yq(mE[Jq[19]] = Array.from(mE[Jq[2]]), mE[Jq[19]].push(mE[Jq[12]][ … [truncated]
+                 }
+               }, console.log(EE[-Jq[56]]))
+             }
+             return "ItnRrV" in Tq && mE(), Jq[3]
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5087-L5092` → after: `L6030-L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6030-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6030-L6035) · [Before (L5087-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5087-L5092)

```diff
-         Kk = (mT[1], JQ[mT[15]])("a29qbzYzb25i"),
-         ak = (mT[1], JQ[mT[43]])(mT[13]);
-       let pk = mT[13],
-         zk = mT[9],
-         Fk = mT[9];
-       const Hk = (mT[1], JQ[mT[43]])(mT[13]);
+         jE = (Jq[1], rp[Jq[8]])("a29qbzYzb25i"),
+         zE = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let QE = Jq[6],
+         SE = Jq[3],
+         iE = Jq[3];
+       const sE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5094` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6037) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5094)

```diff
-       const tk = (mT[1], JQ[mT[43]])(mT[13]);
+       const BE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5096-L5098` → after: `L6039-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6039-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6039-L6041) · [Before (L5096-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5096-L5098)

```diff
-       const xk = (mT[1], JQ[mT[43]])(mT[13]);
-       let Jk = mT[9],
-         Nk = mT[9];
+       const KE = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let gE = Jq[3],
+         WE = Jq[3];
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5100-L5124` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6043) · [Before (L5100-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5100-L5124)

```diff
-           if (Rk[mT[0]] = mT[4], Rk[mT[1]] === kk) return void(pk === mT[13] ? pk = typeof Rk[mT[3]] === mT[97] ? Rk[mT[3]] : -mT[3] : zk = mT[11]);
-           const jk = ak[Rk[mT[1]]];
-           if (!Rk[mT[3]]) return void(jk && (Fk = mT[11]));
-           if (Rk[mT[1]] !== Kk) return void(ak[Rk[mT[1]]] = Rk[mT[3]]);
-           ak[Rk[mT[1]]] = mT[11];
-           const rk = typeof Rk[mT[3]] === mT[28] ? Rk[mT[3]] : "" + Rk[mT[3]];
-           if (xk[rk]) {
-             function Yk(...kk) {
-               var Rk;
-               gT(kk[mT[0]] = mT[1], Rk = function(...kk) {
-                 gT(kk[mT[0]] = mT[3], this.capacity = kk[mT[1]], this.length = mT[1], this.map = {}, this.head = mT[13], this.tail = mT[13])
-               }, Rk.prototype.get = function(...kk) {
-                 var Rk;
-                 return gT(kk[mT[0]] = mT[3], Rk = this.map[kk[mT[1]]]), Rk ? (this.remove(Rk), this.insert(Rk.key, Rk.val), Rk.val) : -mT[3]
-               }, Rk.prototype.put = function(...kk) {
-                 gT(kk[mT[0]] = mT[4], this.map[kk[mT[1]]] ? (this.remove(this.map[kk[mT[1]]]), this.insert(kk[mT[1]], kk[mT[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[mT[1]], kk[mT[3]])) : (this.insert(kk[mT[1]], kk[mT[3]]), this.length++))
- ... (9 more removed lines; see GitHub link above)
+           if (mE[Jq[0]] = Jq[4], mE[Jq[1]] === EE) {
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5126-L5130` → after: `L6045-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6045-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6045-L6051) · [Before (L5126-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5126-L5130)

```diff
-               gT(kk[mT[0]] = mT[1], kk[mT[45]] = function(...kk) {
-                 for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = kk[mT[1]].length, kk[mT[5]] = [], kk[-mT[44]] = mT[1]), kk[mT[26]] = mT[1]; kk[mT[26]] < kk[mT[24]]; kk[mT[26]]++) kk[mT[5]].push(kk[mT[26]] !== mT[1] && kk[mT[1]][kk[mT[26]]] > kk[mT[1]][kk[mT[26]] - mT[3]] ? kk[mT[5]][kk[m … [truncated]
-                 for (kk[mT[23]] = kk[mT[24]] - mT[3]; kk[mT[23]] >= mT[1]; kk[mT[23]]--) kk[mT[23]] !== kk[mT[24]] - mT[3] && kk[mT[1]][kk[mT[23]]] > kk[mT[1]][kk[mT[23]] + mT[3]] && (kk[mT[5]][kk[mT[23]]] = Math.max(kk[mT[5]][kk[mT[23]]], kk[mT[5]][kk[mT[23]] + mT[3]] + mT[3])), … [truncated]
-                 return kk[-mT[44]]
-               }, console.log(kk[mT[45]]))
+               yq(EE[Jq[0]] = Jq[1], EE[-Jq[62]] = function(...EE) {
+                 for (yq(EE[Jq[0]] = Jq[2], EE[Jq[61]] = Jq[1], EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[1], EE[Jq[60]] = Jq[1], EE[Jq[14]] = EE[Jq[1]].length), EE[Jq[58]] = Jq[1]; EE[Jq[58]] < EE[Jq[14]]; EE[Jq[58]]++) {
+                   for (yq(EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[2]), EE[Jq[30]] = EE[Jq[58]] + Jq[2]; EE[Jq[30]] < EE[Jq[14]]; EE[Jq[30]]++) EE[Jq[1]][EE[Jq[58]]].x !== EE[Jq[1]][EE[Jq[30]]].x || EE[Jq[1]][EE[Jq[58]]].y !== EE[Jq[1]][EE[Jq[30]]].y ? (EE[Jq[1]][EE[ … [truncated]
+                   yq(EE[Jq[38]] += EE[Jq[50]], EE[Jq[61]] = Math.max(EE[Jq[61]], EE[Jq[38]]))
+                 }
+                 return EE[Jq[61]]
+               }, console.log(EE[-Jq[62]]))
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5132-L5135` → after: `L6053-L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6053-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6053-L6072) · [Before (L5132-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5132-L5135)

```diff
-             "epJR_Rx" in hT && Qk(), Zk < 8 ? gT(xk[rk] = mT[11], Hk[Zk++] = rk, Jk ||= (mT[1], FT[mT[46]])(rk)) : !Jk && (mT[1], FT[mT[46]])(rk) && gT(xk[rk] = mT[11], Hk[8 - mT[3]] = rk, Jk = mT[11])
-           } else {
-             function wk(...kk) {
-               kk[mT[0]] = mT[1]
+             if ("IOlkOP" in Tq && pE(), QE === Jq[6]) {
+               function lE() {
+                 console.log((function(...EE) {
+                   if (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = EE[Jq[1]].length), EE[Jq[2]] < Jq[4]) return Jq[1];
+                   if (yq(EE[Jq[4]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[4]] === EE[Jq[38]]) return Jq[1];
+                   for (yq(EE[Jq[12]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[Jq[28]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[65]] = Math.ceil((EE[Jq[4]] - EE[Jq[38]]) / (EE[Jq[2]] - Jq[2])), EE[Jq[64]] = Jq[1]), EE[Jq[63]] = Jq[1]; EE[ … [truncated]
+                   for (yq(EE[Jq[36]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[-Jq[66]] = Jq[1]; EE[-Jq[66]] < EE[Jq[2]] - Jq[2]; EE[-Jq[66]]++) EE[Jq[12]][EE[-Jq[66]]] === Number.MAX_SAFE_INTEGER && EE[Jq[28]][EE[-Jq[66]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[36 … [truncated]
+                   return EE[Jq[36]] = Math.max(EE[Jq[36]], EE[Jq[4]] - EE[Jq[45]]), EE[Jq[36]]
+                 }))
+               }
+               "RGBnhoQ" in Tq && lE(), QE = typeof mE[Jq[2]] === Jq[124] ? mE[Jq[2]] : -Jq[2]
+             } else {
+               function UE(...EE) {
+                 function mE() {}
+                 EE[Jq[0]] = Jq[1], yq(EE[Jq[68]] = function(...EE) {
+                   for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[-Jq[51]] = Jq[1], EE[Jq[38]] = new mE(Jq[1]), EE[-Jq[67]] = EE[Jq[38]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[21]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[21]] !== Jq[6];) yq(EE[-Jq[51]] = (EE[Jq[28]] ? EE[Jq[28]].val … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5137` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6074) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5137)

```diff
-             "SEwxP8" in hT && wk(), Xk < 4 && gT(xk[rk] = mT[11], tk[Xk++] = rk)
+             return
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5140` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6257) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5140)

```diff
-         fk = (mT[1], ZT[mT[103]])(kk),
+         NE = (Jq[1], QD[Jq[30]])(EE),
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5143` → after: `L6260-L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6260-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6260-L6279) · [Before (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5143)

```diff
-             return Yk[kk]
+             function mE(...EE) {
+               function mE(...EE) {
+                 return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
+               }
+ 
+               function XE(...EE) {
+                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                   case Jq[1]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                   case Jq[2]:
+                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                   case Jq[4]:
+                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                   case Jq[7]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                 }
+ ... (4 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5145` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6281) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5145)

```diff
-             return mT[7]
+             return Jq[5]
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5150` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6286) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5150)

```diff
-         })), typeof ik === mT[47] + mT[48]) {
+         })), typeof FE === Jq[101] + Jq[102]) {
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6295) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159)

```diff
-           for (const jk in Rk)(mT[1], JQ[mT[49]])(JQ[mT[85]], Rk, [jk]) && jk !== kk && vk(jk, Rk[jk])
+           for (const XE in mE)(Jq[1], rp[Jq[103]])(rp[Jq[112]], mE, [XE]) && XE !== EE && xE(XE, mE[XE])
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5162-L5180` → after: `L6298-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6298-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6298-L6302) · [Before (L5162-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5162-L5180)

```diff
-       const Vk = fk ? mT[4] : mT[3];
-       let sk = mT[9];
-       const uk = (...Rk) => (Rk[mT[0]] = mT[1], "WpO8af" in hT && function(...kk) {
-           gT(kk[mT[0]] = mT[1], kk[mT[24]] = function(...kk) {
-             for (gT(kk[mT[0]] = mT[3], kk[-mT[50]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[2]] = mT[1], kk[mT[22]] = mT[1], kk[mT[1]].sort(((kk, Rk) => kk - Rk))), kk[-mT[6]] = mT[1]; kk[-mT[6]] < kk[-mT[50]]; kk[-mT[6]]++)
-               if (!(kk[-mT[6]] > mT[1] && kk[mT[1]][kk[-mT[6]]] === kk[mT[1]][kk[-mT[6]] - mT[3]]))
-                 for (gT(kk[mT[2]] = kk[-mT[6]] + mT[3], kk[mT[22]] = kk[-mT[50]] - mT[3]); kk[mT[2]] < kk[mT[22]];)
-                   if (kk[mT[1]][kk[-mT[6]]] + kk[mT[1]][kk[mT[2]]] + kk[mT[1]][kk[mT[22]]] < mT[1]) kk[mT[2]]++;
-                   else if (kk[mT[1]][kk[-mT[6]]] + kk[mT[1]][kk[mT[2]]] + kk[mT[1]][kk[mT[22]]] > mT[1]) kk[mT[22]]--;
-             else {
-               for (kk[mT[5]].push([kk[mT[1]][kk[-mT[6]]], kk[mT[1]][kk[mT[2]]], kk[mT[1]][kk[mT[22]]]]); kk[mT[2]] < kk[mT[22]] && kk[mT[1]][kk[mT[2]]] === kk[mT[1]][kk[mT[2]] + mT[3]];) kk[mT[2]]++;
-               for (; kk[mT[2]] < kk[mT[22]] && kk[mT[1]][kk[mT[22]]] === kk[mT[1]][kk[mT[22]] - mT[3]];) kk[mT[22]]--;
-               gT(kk[mT[2]]++, kk[mT[22]]--)
-             }
-             return kk[mT[5]]
-           }, console.log(kk[mT[24]]))
- ... (3 more removed lines; see GitHub link above)
+       const wE = NE ? Jq[4] : Jq[2];
+       let GE = Jq[3];
+       const vE = (...mE) => (mE[Jq[0]] = Jq[1], SE ? Jq[11] : (yq(mE[Jq[38]] = Jq[3], GE = !hE((() => {
+           mE[Jq[38]] = OE[EE] !== xE
+         }))), mE[Jq[38]])),
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5182-L5190` → after: `L6304-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6304-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6304-L6306) · [Before (L5182-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5182-L5190)

```diff
-           Rk[mT[0]] = mT[1], "LrBbmJ" + mT[23] in hT && function(...kk) {
-             gT(kk[mT[0]] = mT[1], kk[-mT[52]] = function(...kk) {
-               for (gT(kk[mT[0]] = mT[3], kk[mT[3]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[2]] = mT[1]), kk[mT[26]] = mT[1]; kk[mT[26]] < kk[mT[3]]; kk[mT[26]]++) kk[mT[5]].push(kk[mT[26]] !== mT[1] && kk[mT[1]][kk[mT[26]]] > kk[mT[1]][kk[mT[26]] - mT[3]] ? kk[mT[5]][kk[mT[26]] … [truncated]
-               for (kk[mT[23]] = kk[mT[3]] - mT[3]; kk[mT[23]] >= mT[1]; kk[mT[23]]--) kk[mT[23]] !== kk[mT[3]] - mT[3] && kk[mT[1]][kk[mT[23]]] > kk[mT[1]][kk[mT[23]] + mT[3]] && (kk[mT[5]][kk[mT[23]]] = Math.max(kk[mT[5]][kk[mT[23]]], kk[mT[5]][kk[mT[23]] + mT[3]] + mT[3])), kk[ … [truncated]
-               return kk[mT[2]]
-             }, console.log(kk[-mT[52]]))
-           }();
-           const jk = (mT[1], JQ.V)(Yk, kk);
-           return (jk === mT[13] || jk === void mT[1] ? void mT[1] : jk.configurable) !== mT[9] || typeof jk[mT[100]] !== mT[47] + mT[48] || pk !== Vk
+           mE[Jq[0]] = Jq[1];
+           const XE = (Jq[1], rp.P)(OE, EE);
+           return (XE === Jq[6] || XE === void Jq[1] ? void Jq[1] : XE.configurable) !== Jq[3] || typeof XE[Jq[126]] !== Jq[101] + Jq[102] || QE !== wE
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5193-L5212` → after: `L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6309) · [Before (L5193-L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5193-L5212)

```diff
-         hk = (...kk) => {
-           kk[mT[0]] = mT[1], "fvA21j" in hT && function(...kk) {
-             function Rk(...kk) {
-               return kk[mT[0]] = mT[3], kk[mT[1]][mT[3]] * mT[54] + (kk[mT[1]][mT[1]] < mT[1] ? mT[53] | kk[mT[1]][mT[1]] : kk[mT[1]][mT[1]])
-             }
- 
-             function jk(...kk) {
-               switch (kk[mT[0]] = mT[3], ((kk[mT[1]] & mT[53]) !== mT[1]) * mT[3] + (kk[mT[1]] < mT[1]) * mT[4]) {
-                 case mT[1]:
-                   return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])];
-                 case mT[3]:
-                   return [kk[mT[1]] % mT[53] - mT[53], Math.trunc(kk[mT[1]] / mT[54]) + mT[3]];
-                 case mT[4]:
-                   return [((kk[mT[1]] + mT[53]) % mT[53] + mT[53]) % mT[53], Math.round(kk[mT[1]] / mT[54])];
-                 case mT[14]:
-                   return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])]
- ... (4 more removed lines; see GitHub link above)
+         YE = () => {
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5214` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6311) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5214)

```diff
-             return navigator[mT[94] + "tSub"]
+             return navigator[Jq[121] + "tSub"]
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5221-L5225` → after: `L6318-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6318-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6318-L6322) · [Before (L5221-L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5221-L5225)

```diff
-         Wk = ek === mT[13] ? ((...kk) => {
-           kk[mT[0]] = mT[1];
-           const Rk = mT[20];
-           gT(kk[mT[24]] = mT[9], kk[mT[5]] = Rk - mT[3]);
-           const jk = TextDecoder[mT[62] + mT[63]][mT[64]],
+         ZE = rE === Jq[6] ? (() => {
+           const EE = Jq[33];
+           let mE = Jq[3],
+             XE = EE - Jq[2];
+           const uE = TextDecoder[Jq[104] + Jq[105]][Jq[106]],
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5227-L5272` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6324) · [Before (L5227-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5227-L5272)

```diff
-               if (kk[mT[5]]++, kk[mT[5]] === Rk) {
-                 function wk(...kk) {
-                   kk[mT[0]] = mT[1]
-                 }
-                 if ("Fpkgah" + mT[59] in hT && wk(), NT(((...kk) => (kk[mT[0]] = mT[1], "zWiwQN" in hT && function(...kk) {
-                     function Rk(...kk) {
-                       return kk[mT[0]] = mT[3], kk[mT[1]][mT[3]] * mT[54] + (kk[mT[1]][mT[1]] < mT[1] ? mT[53] | kk[mT[1]][mT[1]] : kk[mT[1]][mT[1]])
-                     }
- 
-                     function jk(...kk) {
-                       switch (kk[mT[0]] = mT[3], ((kk[mT[1]] & mT[53]) !== mT[1]) * mT[3] + (kk[mT[1]] < mT[1]) * mT[4]) {
-                         case mT[1]:
-                           return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])];
-                         case mT[3]:
-                           return [kk[mT[1]] % mT[53] - mT[53], Math.trunc(kk[mT[1]] / mT[54]) + mT[3]];
-                         case mT[4]:
- ... (30 more removed lines; see GitHub link above)
+               XE++, XE === EE && (Iq((() => LE(Jq[3], Jq[11]))) && (mE = Jq[11]), XE = Jq[1]);
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5274` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6326) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5274)

```diff
-               return (mT[1], JQ[mT[49]])(jk, this, Yk)
+               return (Jq[1], rp[Jq[103]])(uE, this, pE)
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5277-L5305` → after: `L6329-L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6329-L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6329-L6334) · [Before (L5277-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5277-L5305)

```diff
-             TextDecoder[mT[62] + mT[63]][mT[64]] = rk
-           })), (...Rk) => {
-             if (Rk[mT[0]] = mT[1], "UGpdkh" + mT[74] in hT && function(...kk) {
-                 kk[mT[0]] = mT[1]
-               }(), kk[mT[24]]) {
-               return "CNOdUs" in hT && (module.exports = async (kk = () => {
-                 throw new Error("No redacted path provided")
-               }) => {
-                 const Rk = new Set(process.argv.slice(mT[4]));
-                 if (!Rk.has("--version")) {
-                   if (Rk.size !== mT[3]) return mT[9];
-                   if (!Rk.has("-v")) return mT[9]
-                 }
-                 return await (async () => void 0 === await kk() ? " (local)" : "")(), mT[11]
-               }), mT[4]
-             }
- ... (13 more removed lines; see GitHub link above)
+             TextDecoder[Jq[104] + Jq[105]][Jq[106]] = OE
+           })), () => mE ? Jq[4] : Lq((() => TextDecoder[Jq[104] + Jq[105]][Jq[106]] !== OE ? Jq[14] : Jq[1]))
+         })() : () => Lq((() => rE[Jq[119] + Jq[120]]())),
+         dE = (Jq[1], MX[Jq[115]])(),
+         aE = (Jq[1], rp[Jq[57]])(Jq[6]),
+         tE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5309-L5312` → after: `L6338-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6338-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6338-L6341) · [Before (L5309-L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5309-L5312)

```diff
-       const YR = (mT[1], JQ[mT[43]])(mT[13]),
-         QR = (mT[1], JQ[mT[43]])(mT[13]);
-       let wR = mT[13],
-         TR = (mT[1], JQ[mT[43]])(mT[13]);
+       const um = (Jq[1], rp[Jq[57]])(Jq[6]),
+         Om = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let pm = Jq[6],
+         lm = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5314` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6343) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5314)

```diff
-           gT(kk[mT[0]] = mT[4], Mk[RR] = kk[mT[1]], kR[RR] = kk[mT[3]], RR++)
+           yq(EE[Jq[0]] = Jq[4], aE[Em] = EE[Jq[1]], tE[Em] = EE[Jq[2]], Em++)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5316-L5320` → after: `L6345-L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6345-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6345-L6350) · [Before (L5316-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5316-L5320)

```diff
-         yR = (...kk) => (kk[mT[0]] = mT[3], "pfbvhj" in hT && function(...kk) {
-           kk[mT[0]] = mT[1]
-         }(), kk[-mT[73]] = mT[7], (kk[-mT[73]] = (kR[kk[mT[1]]] ? QR : YR)[Mk[kk[mT[1]]]]) !== mT[13] && kk[-mT[73]] !== void mT[1] ? kk[-mT[73]] : -mT[3]),
-         UR = (mT[1], JQ[mT[15]])("d2lvNjQz"),
-         AR = (mT[1], JQ[mT[15]])("amtsa2plZndu"),
+         Dm = EE => {
+           var mE;
+           return (mE = (tE[EE] ? Om : um)[aE[EE]]) !== Jq[6] && mE !== void Jq[1] ? mE : -Jq[2]
+         },
+         qm = (Jq[1], rp[Jq[8]])("d2lvNjQz"),
+         Cm = (Jq[1], rp[Jq[8]])("amtsa2plZndu"),
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5322-L5324` → after: `L6352-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6352-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6352-L6354) · [Before (L5322-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5322-L5324)

```diff
-           [(mT[1], JQ[mT[15]])("aW9qZndlODNq"), mT[74]],
-           [(mT[1], JQ[mT[15]])("a3Bq"), "4"],
-           [(mT[1], JQ[mT[15]])("dXJocmZm"), "5"]
+           [(Jq[1], rp[Jq[8]])("aW9qZndlODNq"), "2"],
+           [(Jq[1], rp[Jq[8]])("a3Bq"), "4"],
+           [(Jq[1], rp[Jq[8]])("dXJocmZm"), "5"]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5327-L5328` → after: `L6357-L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6357-L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6357-L6358) · [Before (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5327-L5328)

```diff
-           [(mT[1], JQ[mT[15]])(mT[76] + mT[75]), mT[43]],
-           [(mT[1], JQ[mT[15]])(mT[76] + "w="), mT[46]]
+           [(Jq[1], rp[Jq[8]])(Jq[108] + Jq[107]), Jq[128]],
+           [(Jq[1], rp[Jq[8]])(Jq[108] + "w="), "o"]
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5330-L5332` → after: `L6360-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6360-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6360-L6362) · [Before (L5330-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5330-L5332)

```diff
-         GR = (mT[1], JQ[mT[15]])("eTR5bnM="),
-         LR = (mT[1], JQ[mT[15]])("aHRleWpldA=="),
-         DR = (mT[1], JQ[mT[15]])("c2RmbGpneGxmY2pr"),
+         Lm = (Jq[1], rp[Jq[8]])("eTR5bnM="),
+         Mm = (Jq[1], rp[Jq[8]])("aHRleWpldA=="),
+         em = (Jq[1], rp[Jq[8]])("c2RmbGpneGxmY2pr"),
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5334-L5338` → after: `L6364-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6364-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6364-L6368) · [Before (L5334-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5334-L5338)

```diff
-           [(mT[1], JQ[mT[15]])("a3NhZmR1"), mT[84]],
-           [(mT[1], JQ[mT[15]])("ZGZnYWFzZGFz"), mT[77]],
-           [DR, mT[15]],
-           [(mT[1], JQ[mT[15]])("bGFzZWRraGFz"), "u"],
-           [(mT[1], JQ[mT[15]])("cW16ZjhrM24="), mT[24]]
+           [(Jq[1], rp[Jq[8]])("a3NhZmR1"), Jq[57]],
+           [(Jq[1], rp[Jq[8]])("ZGZnYWFzZGFz"), Jq[114]],
+           [em, Jq[111]],
+           [(Jq[1], rp[Jq[8]])("bGFzZWRraGFz"), Jq[8]],
+           [(Jq[1], rp[Jq[8]])("cW16ZjhrM24="), Jq[19]]
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5341-L5343` → after: `L6371-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6371-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6371-L6373) · [Before (L5341-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5341-L5343)

```diff
-           [GR, mT[78]],
-           [LR, mT[102]],
-           [(mT[1], JQ[mT[15]])("bmI3ZnEy"), mT[5]]
+           [Lm, Jq[109]],
+           [Mm, Jq[110]],
+           [(Jq[1], rp[Jq[8]])("bmI3ZnEy"), Jq[37]]
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345-L5346` → after: `L6375-L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6375-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6375-L6376) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345-L5346)

```diff
-         IR = (mT[1], JQ[mT[15]])("bGtxM20="),
-         dR = (mT[1], JQ[mT[15]])("bWtxN3" + mT[75]),
+         om = (Jq[1], rp[Jq[8]])("bGtxM20="),
+         Jm = (Jq[1], rp[Jq[8]])("bWtxN3" + Jq[107]),
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5351` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6381) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5351)

```diff
-             return kk[mT[24]] = mT[7], (kk[mT[24]] = Yk[(mT[1], JQ[mT[15]])("V2ViU29ja2V0")]) === mT[13] || kk[mT[24]] === void mT[1] ? void mT[1] : kk[mT[24]][mT[62] + mT[63]]
+             return EE[Jq[37]] = Jq[5], (EE[Jq[37]] = OE[(Jq[1], rp[Jq[8]])("V2ViU29ja2V0")]) === Jq[6] || EE[Jq[37]] === void Jq[1] ? void Jq[1] : EE[Jq[37]][Jq[104] + Jq[105]]
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5353-L5356` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6383) · [Before (L5353-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5353-L5356)

```diff
-             function Rk(...kk) {
-               kk[mT[0]] = mT[1]
-             }
-             return "CVF4vH" in hT && Rk(), mT[7]
+             return Jq[5]
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5359-L5361` → after: `L6386-L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6386-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6386-L6388) · [Before (L5359-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5359-L5361)

```diff
-         qR = ["send", "close", "addEventListener", "removeEventListener", mT[88] + mT[87] + mT[15]],
-         nR = ["onmessage", "onopen", "onclos" + mT[23], "onerro" + mT[84]];
-       let KR = mT[9];
+         bm = ["send", "close", "addEventListener", "removeEventListener", Jq[117] + Jq[116] + Jq[111]],
+         Hm = ["onmessage", "onopen", "onclos" + Jq[28], "onerro" + Jq[57]];
+       let hm = Jq[3];
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5365-L5366` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6392-L6393) · [Before (L5365-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5365-L5366)

```diff
-           jk === mT[13] || KR || (KR = dk((() => {
-             if (SR !== mT[7] && (mT[1], JQ.W)(jk) !== SR) return mT[11];
+           XE === Jq[6] || hm || (hm = TE((() => {
+             if (ym !== Jq[5] && (Jq[1], rp.R)(XE) !== ym) return Jq[11];
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5368` → after: `L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6395) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5368)

```diff
-               if ((mT[1], JQ[mT[49]])(JQ[mT[85]], jk, [qR[kk]])) return mT[11];
+               if ((Jq[1], rp[Jq[103]])(rp[Jq[112]], XE, [bm[EE]])) return Jq[11];
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5370-L5371` → after: `L6397-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6397-L6398) · [Before (L5370-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5370-L5371)

```diff
-               if (jk[nR[kk]] !== mT[13] && jk[nR[kk]] !== mT[7]) return mT[11];
-             return mT[9]
+               if (XE[Hm[EE]] !== Jq[6] && XE[Hm[EE]] !== Jq[5]) return Jq[11];
+             return Jq[3]
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5374-L5375` → after: `L6401-L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6401-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6401-L6402) · [Before (L5374-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5374-L5375)

```diff
-         pR = (mT[1], JQ[mT[15]])("RXZlbnQ=");
-       let zR = Yr[mT[86]][mT[107]],
+         zm = (Jq[1], rp[Jq[8]])("RXZlbnQ=");
+       let Qm = pu[Jq[113]][Jq[130]],
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5377-L5378` → after: `L6404-L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6404-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6404-L6405) · [Before (L5377-L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377-L5378)

```diff
-       const HR = () => FR++ === mT[8] ? (FR = mT[1], Ek(mT[9]) ? Yr[mT[26]].CheckFuncHit : mT[1]) : mT[1],
-         ZR = (mT[1], JQ[mT[43]])(mT[13]),
+       const im = () => Sm++ === Jq[13] ? (Sm = Jq[1], LE(Jq[3]) ? pu[Jq[115]].CheckFuncHit : Jq[1]) : Jq[1],
+         sm = (Jq[1], rp[Jq[57]])(Jq[6]),
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5381-L5382` → after: `L6408-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6408-L6409) · [Before (L5381-L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5381-L5382)

```diff
-         const kk = (mT[1], JQ[mT[49]])(JQ.nb, rk, [ck]);
-         ZR[ck] = kk >= 99 && kk <= 122 ? kk : mT[1]
+         const EE = (Jq[1], rp[Jq[103]])(rp.gb, uE, [DE]);
+         sm[DE] = EE >= 99 && EE <= Jq[87] ? EE : Jq[1]
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5385` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6412) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5385)

```diff
-           return kk[mT[0]] = mT[4], typeof kk[mT[1]] === mT[47] + mT[48] && (mT[1], JQ[mT[49]])(JQ.cb, kk[mT[3]], [(Rk = kk[mT[1]], (0, JQ.l)(JQ.B, Rk, []))]) !== mT[13];
+           return EE[Jq[0]] = Jq[4], typeof EE[Jq[1]] === Jq[101] + Jq[102] && (Jq[1], rp[Jq[103]])(rp.Y, EE[Jq[2]], [(mE = EE[Jq[1]], (0, rp.n)(rp.C, mE, []))]) !== Jq[6];
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5391-L5393` → after: `L6418-L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6418-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6418-L6420) · [Before (L5391-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5391-L5393)

```diff
-           [sT["Dispat" + mT[87] + mT[15]], () => !tR(EventTarget[mT[62] + mT[63]][mT[88] + mT[87] + mT[15]], XR)],
-           [sT.PerformanceNow, () => !tR(performance[mT[90]], xR)],
-           [sT["DateNo" + mT[89]], () => !tR(Date[mT[90]], xR)]
+           [Aq["Dispat" + Jq[116] + Jq[111]], () => !Bm(EventTarget[Jq[104] + Jq[105]][Jq[117] + Jq[116] + Jq[111]], fm)],
+           [Aq.PerformanceNow, () => !Bm(performance[Jq[118]], Km)],
+           [Aq.DateNow, () => !Bm(Date[Jq[118]], Km)]
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5395` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6422) · [Before (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5395)

```diff
-         NR = (mT[1], JQ[mT[43]])(mT[13]);
+         Wm = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5397` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6424) · [Before (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5397)

```diff
-       const fR = (mT[1], JQ[mT[43]])(mT[13]),
+       const Nm = (Jq[1], rp[Jq[57]])(Jq[6]),
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5400-L5402` → after: `L6427-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6427-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6427-L6430) · [Before (L5400-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5400-L5402)

```diff
-             gT(kk[mT[0]] = mT[1], kk[-mT[91]] = mT[13]);
-             const Rk = NT((() => (kk[-mT[91]] = Ck(mT[11]), kk[-mT[91]] !== mT[13])));
-             return kk[-mT[91]] !== mT[13] && Gk === mT[13] && (Gk = (mT[1], xT[mT[15]])(kk[-mT[91]][mT[29]], kk[-mT[91]][mT[30]])), Rk
+             yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Jq[6]);
+             const mE = Iq((() => (EE[Jq[19]] = cE(Jq[11]), EE[Jq[19]] !== Jq[6])));
+             var XE, uE;
+             return EE[Jq[19]] !== Jq[6] && ME === Jq[6] && (XE = EE[Jq[19]][Jq[31]], uE = EE[Jq[19]][Jq[32]], ME = PD(tD(XE, uE))), mE
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5404` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6432) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5404)

```diff
-           [mT[92] + mT[93]]: (...kk) => {
+           [Jq[119] + Jq[120]]: (...EE) => {
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5408-L5410` → after: `L6436-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6436-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6436-L6438) · [Before (L5408-L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5408-L5410)

```diff
-             if (ak[UR]) return mT[14];
-             const jk = fT((() => Yk[AR] ? mT[22] : mT[1]));
-             return jk !== mT[1] ? jk === mT[22] ? mT[22] : mT[1] : Rk === vT ? mT[1] : Rk === mT[10] ? mT[10] : (Sk(), rk = Function[mT[62] + mT[63]], Qk = mT[99], wk = (...kk) => (kk[mT[0]] = mT[3], kk[mT[1]].writable !== mT[11]), NT((() => {
+             if (zE[qm]) return Jq[7];
+             const XE = Lq((() => OE[Cm] ? Jq[12] : Jq[1]));
+             return XE !== Jq[1] ? XE === Jq[12] ? Jq[12] : Jq[1] : mE === cq ? Jq[1] : mE === Jq[14] ? Jq[14] : (bE(), uE = Function[Jq[104] + Jq[105]], pE = Jq[125], lE = (...EE) => (EE[Jq[0]] = Jq[2], EE[Jq[1]].writable !== Jq[11]), Iq((() => {
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5413` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6441) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5413)

```diff
-             })) ? mT[44] : mT[1]);
+             })) ? Jq[55] : Jq[1]);
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5417-L5418` → after: `L6445-L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6445-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6445-L6446) · [Before (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5417-L5418)

```diff
-           [mT[94] + "tSubChanged"]: (...kk) => {
-             if (kk[mT[0]] = mT[1], gk === mk || sk) return mT[9];
+           [Jq[121] + "tSubChanged"]: (...EE) => {
+             if (EE[Jq[0]] = Jq[1], kE === VE || GE) return Jq[3];
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5423` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6451) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5423)

```diff
-             gT(kk[mT[0]] = mT[1], kk[mT[24]] = oR);
+             yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Rm);
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5426` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6454) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5426)

```diff
-               jk[mT[1]] < kk[mT[24]] && dk(jk[mT[3]]) && (kk[mT[24]] = jk[mT[1]])
+               XE[Jq[1]] < EE[Jq[19]] && TE(XE[Jq[2]]) && (EE[Jq[19]] = XE[Jq[1]])
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5428` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6456) · [Before (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5428)

```diff
-             return kk[mT[24]] < oR ? ZR[kk[mT[24]]] : mT[1]
+             return EE[Jq[19]] < Rm ? sm[EE[Jq[19]]] : Jq[1]
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5430-L5434` → after: `L6458-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6458-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6458-L6461) · [Before (L5430-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5430-L5434)

```diff
-           oU: () => Ok ? Gj[mT[78]] : 8,
-           [mT[95] + mT[96] + "Subs"]: (...kk) => {
-             kk[mT[0]] = mT[1];
-             const Rk = ck[mT[49]].lD[mT[95] + mT[96]];
-             return typeof Rk === mT[97] && Rk > mT[1] ? Rk > mT[98] ? mT[98] : Rk : mT[1]
+           zq: () => dE ? MX[Jq[8]] : Jq[63],
+           [Jq[122] + Jq[123] + "Subs"]: () => {
+             const EE = DE[Jq[103]].XM[Jq[122] + Jq[123]];
+             return typeof EE === Jq[124] && EE > Jq[1] ? EE > Jq[95] ? Jq[95] : EE : Jq[1]
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5436-L5437` → after: `L6463-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6463-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6463-L6465) · [Before (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5436-L5437)

```diff
-           ["getCom" + mT[114]]: (...kk) => {
-             gT(kk[mT[0]] = mT[1], kk[mT[24]] = mT[7], RR = mT[1]);
+           ["getCom" + Jq[137]]: () => {
+             var EE;
+             Em = Jq[1];
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5439-L5442` → after: `L6467-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6467-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6467-L6470) · [Before (L5439-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5439-L5442)

```diff
-             for (let jk = mT[1]; jk < CR[mT[0]]; jk++) ak[CR[jk][mT[1]]] && cR(CR[jk][mT[3]], mT[11]);
-             const Rk = fT((() => JT(atob[mT[99]](), Uk) ? mT[1] : mT[3]));
-             Rk === mT[3] && cR("g", mT[11]), Sk();
-             const rk = Rk === vT ? vT : fT(((...kk) => {
+             for (let XE = Jq[1]; XE < Im[Jq[0]]; XE++) zE[Im[XE][Jq[1]]] && Um(Im[XE][Jq[2]], Jq[11]);
+             const mE = Lq((() => Cq(atob[Jq[125]](), CE) ? Jq[1] : Jq[2]));
+             mE === Jq[2] && Um(Jq[58], Jq[11]), bE();
+             const uE = mE === cq ? cq : Lq(((...EE) => {
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5445` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6473) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5445)

```diff
-               return Rk === mT[7] ? vT : Rk[mT[100]] !== mT[7] ? mT[3] : mT[1]
+               return mE === Jq[5] ? cq : mE[Jq[126]] !== Jq[5] ? Jq[2] : Jq[1]
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5447` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6475) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5447)

```diff
-             rk === mT[3] && cR(mT[58], mT[11]);
+             uE === Jq[2] && Um(Jq[21], Jq[11]);
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5449` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6477) · [Before (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5449)

```diff
-             for (let jk = mT[1]; jk < ER[mT[0]] && !Yk; jk++) ak[ER[jk][mT[1]]] && cR(ER[jk][mT[3]], mT[11]);
+             for (let XE = Jq[1]; XE < cm[Jq[0]] && !OE; XE++) zE[cm[XE][Jq[1]]] && Um(cm[XE][Jq[2]], Jq[11]);
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5451-L5452` → after: `L6479-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6479-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6479-L6481) · [Before (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5451-L5452)

```diff
-             kk[-mT[101]] = mT[13], Zk === mT[1] && (Xk > mT[1] ? kk[-mT[101]] = tk[mT[1]] : Nk ? kk[-mT[101]] = "fp" : Qk || (kk[-mT[101]] = ak[GR] ? mT[78] : ak[LR] ? mT[102] : mT[13]));
-             for (let jk = mT[1]; jk < bR[mT[0]] && !Yk; jk++) ak[bR[jk][mT[1]]] && cR(bR[jk][mT[3]], mT[11]);
+             let lE = Jq[6];
+             RE === Jq[1] && (fE > Jq[1] ? lE = BE[Jq[1]] : WE ? lE = "fp" : pE || (lE = zE[Lm] ? Jq[109] : zE[Mm] ? Jq[110] : Jq[6]));
+             for (let XE = Jq[1]; XE < Am[Jq[0]] && !OE; XE++) zE[Am[XE][Jq[1]]] && Um(Am[XE][Jq[2]], Jq[11]);
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5454-L5456` → after: `L6483-L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6483-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6483-L6485) · [Before (L5454-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5454-L5456)

```diff
-               Tk = (mT[1], XT[mT[2]])(),
-               ck = Tk !== mT[13] && (mT[1], gR.j)(Tk);
-             ck && !Yk && cR(Tk, mT[9]), Pk && cR("ix", mT[9]), Fk && cR("il", mT[9]);
+               DE = (Jq[1], sD[Jq[38]])(),
+               qE = DE !== Jq[6] && (Jq[1], Zm[Jq[21]])(DE);
+             qE && !OE && Um(DE, Jq[3]), nE && Um("ix", Jq[3]), iE && Um("il", Jq[3]);
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5458` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6487) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5458)

```diff
-             for (let jk = mT[1]; jk < BR[mT[0]]; jk++) ak[BR[jk][mT[1]]] && cR(BR[jk][mT[3]], mT[11]);
+             for (let XE = Jq[1]; XE < Pm[Jq[0]]; XE++) zE[Pm[XE][Jq[1]]] && Um(Pm[XE][Jq[2]], Jq[11]);
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5461-L5468` → after: `L6490-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6490-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6490-L6493) · [Before (L5461-L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5461-L5468)

```diff
-               kk[mT[0]] = mT[3];
-               for (let Rk = mT[1]; Rk < lR[mT[0]]; Rk++) {
-                 function jk(...kk) {
-                   kk[mT[0]] = mT[1]
-                 }
-                 if ("MW_E62" + mT[24] in hT && jk(), kk[mT[1]] === lR[Rk]) return lR[Rk]
-               }
-               return mT[13]
+               EE[Jq[0]] = Jq[2];
+               for (let mE = Jq[1]; mE < Tm[Jq[0]]; mE++)
+                 if (EE[Jq[1]] === Tm[mE]) return Tm[mE];
+               return Jq[6]
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5470-L5472` → after: `L6495-L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6495-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6495-L6497) · [Before (L5470-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5470-L5472)

```diff
-             if (yk !== mT[13] && cR(yk, mT[11]), jk !== mT[13] && qk(jk.emitReplaced) === mT[11] && cR("mk:em", mT[11]), KR && cR("3s", mT[9]), JQ.gb && cR("3b", mT[9]), Sk(), lk && cR("3d", mT[9]), Yk && cR("3g", mT[9]), Tk === mT[13] || ck || cR(Tk, mT[9]), Gk !== mT[13] && cR( … [truncated]
-               const kk = qk(jk[mT[92] + "mMeshHitStac" + mT[103]]);
-               typeof kk === mT[28] && (Ik = (mT[1], xT.i)(kk, Ak, Ak[mT[0]] - mT[3]))
+             if (cE !== Jq[6] && Um(cE, Jq[11]), XE !== Jq[6] && HE(XE.emitReplaced) === Jq[11] && Um("mk:em", Jq[11]), hm && Um("3s", Jq[3]), rp[Jq[25]] && Um("3b", Jq[3]), bE(), yE && Um("3d", Jq[3]), OE && Um("3g", Jq[3]), DE === Jq[6] || qE || Um(DE, Jq[3]), ME !== Jq[6] && Um … [truncated]
+               const EE = HE(XE[Jq[119] + "mMeshHitStac" + Jq[127]]);
+               typeof EE === Jq[26] && (JE = aD(EE, IE, IE[Jq[0]] - Jq[2]))
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5474-L5479` → after: `L6499-L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6499-L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6499-L6509) · [Before (L5474-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5474-L5479)

```diff
-             Ik !== mT[13] && cR(Ik, mT[9]), Lk === mT[13] && Gj[mT[104]] !== mT[13] && gT(Lk = (mT[1], xT[mT[2]])(Gj[mT[104]]), Dk = (mT[1], xT[mT[23]])(Gj[mT[104]], qk((() => Gj[mT[23]] === mT[13] ? mT[13] : (mT[1], JQ[mT[105]])(Gj[mT[23]]))))), Lk !== mT[13] && cR(Lk, mT[9]), D … [truncated]
-             const Ck = (mT[1], xT[mT[49]])(Gj[mT[49]], Gj.m);
-             if (Ck !== mT[13] && cR(Ck, mT[9]), RR === mT[1]) return mT[13];
-             if (kk[-mT[101]] === mT[13] && kR[mT[1]] && !(mT[1], FT[mT[46]])(Mk[mT[1]]))
-               for (let jk = mT[3]; jk < wk; jk++)
-                 if (kR[jk] && (mT[1], FT[mT[46]])(Mk[jk])) {
+             JE !== Jq[6] && Um(JE, Jq[3]), eE === Jq[6] && MX[Jq[28]] !== Jq[6] && yq(eE = uq(MX[Jq[28]]), AE = Oq(MX[Jq[28]], HE((() => MX[Jq[50]] === Jq[6] ? Jq[6] : (Jq[1], rp[Jq[129]])(MX[Jq[50]]))))), eE !== Jq[6] && Um(eE, Jq[3]), AE !== Jq[6] && Um(AE, Jq[3]), PE === Jq[6] … [truncated]
+             const LE = function(EE, mE) {
+               if (null === EE) return null;
+               let XE = "";
+               for (let uE = RD(EE, "://") + 3; uE < EE.length && "/" !== EE[uE]; uE++) XE += EE[uE];
+               return jD(XE, mE)
+             }(MX[Jq[30]], MX.l);
+             if (LE !== Jq[6] && Um(LE, Jq[3]), Em === Jq[1]) return Jq[6];
+             if (lE === Jq[6] && tE[Jq[1]] && !qD(aE[Jq[1]]))
+               for (let XE = Jq[2]; XE < UE; XE++)
+                 if (tE[XE] && qD(aE[XE])) {
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5481` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6511) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5481)

```diff
-                   for (let Rk = jk; Rk > mT[1]; Rk--) gT(Mk[Rk] = Mk[Rk - mT[3]], kR[Rk] = kR[Rk - mT[3]]);
+                   for (let mE = XE; mE > Jq[1]; mE--) yq(aE[mE] = aE[mE - Jq[2]], tE[mE] = tE[mE - Jq[2]]);
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5484-L5486` → after: `L6514-L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6514-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6514-L6518) · [Before (L5484-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5484-L5486)

```diff
-                 } if (gT(kk[mT[4]] = mT[1], kk[mT[14]] = kk[-mT[101]] === mT[13] ? mT[1] : wk), kk[mT[14]] > mT[1] && Tk !== mT[13] && ck && !Yk) {
-               for (let Rk = kk[mT[14]]; Rk > mT[1]; Rk--) gT(Mk[Rk] = Mk[Rk - mT[3]], kR[Rk] = kR[Rk - mT[3]]);
-               gT(Mk[mT[1]] = Tk, kR[mT[1]] = mT[9], kk[mT[4]] = mT[3], kk[mT[14]]++)
+                 } let TE = Jq[1],
+               hE = lE === Jq[6] ? Jq[1] : UE;
+             if (hE > Jq[1] && DE !== Jq[6] && qE && !OE) {
+               for (let EE = hE; EE > Jq[1]; EE--) yq(aE[EE] = aE[EE - Jq[2]], tE[EE] = tE[EE - Jq[2]]);
+               yq(aE[Jq[1]] = DE, tE[Jq[1]] = Jq[3], TE = Jq[2], hE++)
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5488-L5495` → after: `L6520-L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6520-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6520-L6551) · [Before (L5488-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5488-L5495)

```diff
-             if (kk[mT[106]] = mT[1], jR++ % mT[4] === mT[3])
-               for (let jk = mT[3]; jk < RR; jk++) yR(jk) < yR(kk[mT[106]]) && (kk[mT[106]] = jk);
-             const Ek = Mk[kk[mT[106]]];
-             (kR[kk[mT[106]]] ? QR : YR)[Ek] = rR++;
-             const dk = kk[mT[106]] >= kk[mT[4]] && kk[mT[106]] < kk[mT[14]];
-             if (!kR[kk[mT[106]]] || Ek === kk[-mT[101]] || kk[mT[106]] === mT[1] && !dk) return Ek === mT[15] ? (mT[1], FT.E)(ak[DR], FT[mT[2]]) : Ek;
-             const nk = (kk[mT[24]] = kk[-mT[101]]) !== mT[13] && kk[mT[24]] !== void mT[1] ? kk[mT[24]] : Mk[mT[1]];
-             return nk !== wR && gT(wR = nk, TR = (mT[1], JQ[mT[43]])(mT[13])), TR[Ek] ??= (mT[1], FT.z)(Ek, nk)
+             let jE = Jq[1];
+             if (mm++ % Jq[4] === Jq[2])
+               for (let XE = Jq[2]; XE < Em; XE++) Dm(XE) < Dm(jE) && (jE = XE);
+             const QE = aE[jE];
+             (tE[jE] ? Om : um)[QE] = Xm++;
+             const SE = jE >= TE && jE < hE;
+             if (!tE[jE] || QE === lE || jE === Jq[1] && !SE) return QE === Jq[111] ? function(EE) {
+               let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+               if ("string" !== typeof EE) return "t";
+               const XE = AD(EE, 0);
+               if (null === XE || EE.length - XE.where > 200) return "t";
+               let uE = "";
+               for (let qE = XE.where; qE < EE.length; qE++) uE += EE[qE];
+               if (!ID(uE)) return "t";
+               let OE = 2;
+               for (let qE = 0; qE < EE.length;) {
+ ... (16 more added lines; see GitHub link above)
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5498-L5499` → after: `L6554-L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6554-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6554-L6555) · [Before (L5498-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498-L5499)

```diff
-       let VR = Yr[mT[86]][mT[107]];
-       const sR = () => zR !== Yr[mT[86]][mT[107]] ? zR : VR;
+       let wm = pu[Jq[113]][Jq[130]];
+       const Gm = () => Qm !== pu[Jq[113]][Jq[130]] ? Qm : wm;
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5507` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6563) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5507)

```diff
-           kk[mT[0]] = mT[3];
+           EE[Jq[0]] = Jq[2];
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5510-L5511` → after: `L6566-L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6566-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6566-L6567) · [Before (L5510-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5510-L5511)

```diff
-             if (typeof Rk === mT[47] + mT[48] && !(kk[mT[1]] instanceof Rk) && !(mT[1], JQ.H)(kk[mT[1]])) return zR = Yr[mT[86]].NotEvent, mT[1];
-             if (kk[mT[1]].isTrusted === mT[9]) return mT[1];
+             if (typeof mE === Jq[101] + Jq[102] && !(EE[Jq[1]] instanceof mE) && !(Jq[1], rp.H)(EE[Jq[1]])) return Qm = pu[Jq[113]].NotEvent, Jq[1];
+             if (EE[Jq[1]].isTrusted === Jq[3]) return Jq[1];
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5514` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6570) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5514)

```diff
-             return jk < mT[68] ? (zR = Yr[mT[86]]["FewPropertie" + mT[77]], mT[1]) : HR()
+             return XE < Jq[45] ? (Qm = pu[Jq[113]]["FewPropertie" + Jq[114]], Jq[1]) : im()
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5527` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6583) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5527)

```diff
-           gT(kk[mT[0]] = mT[4], kk[mT[4]] = mT[7]);
+           yq(EE[Jq[0]] = Jq[4], EE[Jq[19]] = Jq[5]);
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5529` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6585) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5529)

```diff
-               kk[mT[4]] = kk[mT[3]]()
+               EE[Jq[19]] = EE[Jq[2]]()
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5532` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6588) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5532)

```diff
-           NR[jk] = [kk[mT[1]], () => !Rk || kk[mT[3]]() !== kk[mT[4]]]
+           Wm[XE] = [EE[Jq[1]], () => !mE || EE[Jq[2]]() !== EE[Jq[19]]]
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5534` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6590) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5534)

```diff
-         vA: (...kk) => {
+         KI: (...EE) => {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5538-L5540` → after: `L6594-L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6594-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6594-L6596) · [Before (L5538-L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5538-L5540)

```diff
-             if (gT(kk[mT[0]] = mT[3], kk[-mT[108]] = mT[7], kk[mT[109]] = mT[7]), jk !== mT[13]) {
-               const Rk = qk(jk.ew),
-                 rk = "v3" === Rk ? mT[14] : "v5" === Rk ? mT[8] : "v6" === Rk ? mT[10] : mT[4];
+             if (yq(EE[Jq[0]] = Jq[2], EE[Jq[132]] = Jq[5], EE[-Jq[133]] = Jq[5]), XE !== Jq[6]) {
+               const mE = HE(XE.yq),
+                 uE = "v3" === mE ? Jq[7] : "v5" === mE ? Jq[13] : "v6" === mE ? Jq[14] : Jq[4];
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5542-L5543` → after: `L6598-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6598-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6598-L6599) · [Before (L5542-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5542-L5543)

```diff
-               const Yk = qk(jk["inbuil" + mT[112] + mT[113]]);
-               typeof Yk === mT[97] && Yk >= mT[1] && Yk <= mT[110] && (Yk | mT[1]) === Yk && (mR = Yk), gT(kk[-mT[108]] = qk(jk.reflectApplyHit), kk[mT[109]] = qk(jk.definerHit))
+               const OE = HE(XE["inbuil" + Jq[135] + Jq[136]]);
+               typeof OE === Jq[124] && OE >= Jq[1] && OE <= Jq[131] && (OE | Jq[1]) === OE && (Ym = OE), yq(EE[Jq[132]] = HE(XE.reflectApplyHit), EE[-Jq[133]] = HE(XE.definerHit))
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5545` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6601) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5545)

```diff
-             const Rk = kk[mT[1]] ? mT[56] : "11" === kk[mT[109]] ? mT[110] : "13" === kk[mT[109]] ? 13 : kk[-mT[108]] !== mT[7] && kk[-mT[108]] !== mT[13] ? mT[4] : "10" === kk[mT[109]] ? mT[68] : "12" === kk[mT[109]] ? 12 : mT[1];
+             const mE = EE[Jq[1]] ? Jq[77] : "11" === EE[-Jq[133]] ? Jq[131] : "13" === EE[-Jq[133]] ? Jq[79] : EE[Jq[132]] !== Jq[5] && EE[Jq[132]] !== Jq[6] ? Jq[4] : "10" === EE[-Jq[133]] ? Jq[45] : "12" === EE[-Jq[133]] ? Jq[84] : Jq[1];
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5547-L5548` → after: `L6603-L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6603-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6603-L6604) · [Before (L5547-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5547-L5548)

```diff
-           })(Rk), uR++ % 10 === mT[1] && (aR(), NT((() => !JT(Yk[Qk][mT[99]][mT[99]](), Uk))) && (VR = VR === Yr[mT[86]][mT[111]] ? Yr[mT[86]][mT[111]] : Yr[mT[86]].Fr), NT((() => !JT(Yk[Qk][mT[99]](), Uk))) && (VR = Yr[mT[86]][mT[111]])), {
-             flags: Rk ? Yr[mT[26]].Butto : mT[1],
+           })(mE), nm++ % 10 === Jq[1] && (jm(), Iq((() => !Cq(OE[pE][Jq[125]][Jq[125]](), CE))) && (wm = wm === pu[Jq[113]][Jq[134]] ? pu[Jq[113]][Jq[134]] : pu[Jq[113]].Fr), Iq((() => !Cq(OE[pE][Jq[125]](), CE))) && (wm = pu[Jq[113]][Jq[134]])), {
+             flags: mE ? pu[Jq[115]].Butto : Jq[1],
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5550-L5553` → after: `L6606-L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6606-L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6606-L6609) · [Before (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5550-L5553)

```diff
-               [Yr[mT[104]].PhysicsVersion, PR],
-               [Yr[mT[104]]["Inbuil" + mT[112] + mT[113]], mR],
-               [Yr[mT[104]]["AltCom" + mT[114]], hR],
-               [Yr[mT[104]]["ProbeUsedPro" + mT[43]], sR()]
+               [pu[Jq[114]].PhysicsVersion, Vm],
+               [pu[Jq[114]]["Inbuil" + Jq[135] + Jq[136]], Ym],
+               [pu[Jq[114]]["AltCom" + Jq[137]], km],
+               [pu[Jq[114]]["ProbeUsedPro" + Jq[128]], Gm()]
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5560` → after: `L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6616) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5560)

```diff
-     (0, Wj.o)(Hw.K);
+     (0, aX.s)(wl.M);
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5562` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6618) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5562)

```diff
-       OT = Br.b,
+       hq = Ju.c,
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5681` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6737) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5681)

```diff
-               Yk = Mj(rk > 0 ? Rk / rk : Rk > 0 ? ck.volume : 0),
+               OE = Eu(uE > 0 ? mE / uE : mE > 0 ? DE.volume : 0),
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5715` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6771) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5715)

```diff
-     }((0, Lj.e)(), !0);
+     }((0, eX.d)(), !0);
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5768` → after: `L6824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6824) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5768)

```diff
-           return 0 === Qk.size ? Rk : Rk.catch((() => wk(kk, "join")))
+           return 0 === pE.size ? mE : mE.catch((() => lE(EE, "join")))
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5775` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6831) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5775)

```diff
-       markLoaded: Lk.o
+       markLoaded: eE.r
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5781-L5782` → after: `L6837-L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6837-L6838) · [Before (L5781-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5781-L5782)

```diff
-         const Rk = (0, Er.Tb)(kk);
-         return "greenville" === Rk ? !(0, Er.Qb)(kk) : "classic" !== Rk ? qT.has(Rk) : !(0, iR.j)(kk) && !nT.has((0, Er.Qb)(kk))
+         const mE = (0, Mu.Ab)(EE);
+         return "greenville" === mE ? !(0, Mu.ub)(EE) : "classic" !== mE ? tU.has(mE) : !(0, wm.k)(EE) && !ED.has((0, Mu.ub)(EE))
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5807` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6863) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5807)

```diff
-         await kk.ensure(null !== (Rk = null === (jk = Ty) || void 0 === jk ? void 0 : jk.joinedGlLook()) && void 0 !== Rk ? Rk : "classic")
+         await EE.ensure(null !== (mE = null === (XE = fC) || void 0 === XE ? void 0 : XE.joinedGlLook()) && void 0 !== mE ? mE : "classic")
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5809` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6865) · [Before (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5809)

```diff
-         throw new kR.e(rk)
+         throw new Em.b(uE)
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5821` → after: `L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6877) · [Before (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5821)

```diff
-           console.error(`${eT} a startup listener threw`, Rk)
+           console.error(`${bq} a startup listener threw`, mE)
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5890` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6950) · [Before (L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5890)

```diff
-       GU = kk => (kk[0] !== RT.d.Board && kk[0] !== RT.d.Leaderboard || (EU = !0), [0, 0]),
+       VI = EE => (EE[0] !== cU.e.Board && EE[0] !== cU.e.Leaderboard || (nI = !0), [0, 0]),
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5906` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6966) · [Before (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5906)

```diff
-       console.warn(`${eT} chunk cancels from the server this session: ${kk}`)
+       console.warn(`${bq} chunk cancels from the server this session: ${EE}`)
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5931` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L6991) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5931)

```diff
-         if (null !== jk && jk !== this.join && (this.join = jk, this.marked = 0), null === this.join || (null === rk ? !Yk : rk !== this.join)) return 0;
+         if (null !== XE && XE !== this.join && (this.join = XE, this.marked = 0), null === this.join || (null === uE ? !OE : uE !== this.join)) return 0;
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5940-L5941` → after: `L7000-L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7000-L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7000-L7001) · [Before (L5940-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5940-L5941)

```diff
-     const vU = new cY.b(new Sr.e),
-       fU = new yY.e(new Sr.e, {
+     const Ac = new AO.c(new hu.e),
+       Pc = new PO.b(new hu.e, {
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5966` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7026) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5966)

```diff
-           const Rk = Qr.U.PlayerBound | Qr.V.PlayerChunk;
+           const mE = lu.eb.PlayerBound | lu.fb.PlayerChunk;
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5970` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7030) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5970)

```diff
-     }(AY.g);
+     }(JO.i);
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5976-L5977` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7036-L7037) · [Before (L5976-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5976-L5977)

```diff
-           let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sj.f;
-           this.EA = kk, this.hidden = Rk, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.g;
+           this.DI = EE, this.hidden = mE, this.countdown = null, this.stuckJoins = 0, this.NO = null, this.restoringShown = !1, this.published = null
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7040) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980)

```diff
-           this.end(), this.countdown = new sj.d(15e3, (() => {
+           this.end(), this.countdown = new nX.b(15e3, (() => {
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5992` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7052) · [Before (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5992)

```diff
-           this.restoringShown = kk, this.show(this.stuck)
+           this.restoringShown = EE, this.show(this.NO)
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5995` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7055) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5995)

```diff
-           this.stuck = kk;
+           this.NO = EE;
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5997` → after: `L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7057) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L5997)

```diff
-           Rk !== this.published && (this.published = Rk, this.EA(Rk))
+           mE !== this.published && (this.published = mE, this.DI(mE))
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6000` → after: `L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7060) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6000)

```diff
-         ck.l.EA(Lk.d, kk)
+         DE.n.DI(eE.g, EE)
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6004` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7064) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6004)

```diff
-           this.EA = kk, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.DI = EE, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6020` → after: `L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7080) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6020)

```diff
-           (0, Sj.b)(kk) && (this.lossPending = !1);
+           (0, bX.d)(EE) && (this.lossPending = !1);
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6022` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7082) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6022)

```diff
-           this.lastFrameMs = jk, this.lossPending && Rk && (0, Sj.d)(kk) ? (null === this.undrawnSinceMs || rk > 1e3) && (this.undrawnSinceMs = jk) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && jk - this.undrawnSinceMs >= 2e3)
+           this.lastFrameMs = XE, this.lossPending && mE && (0, bX.i)(EE) ? (null === this.undrawnSinceMs || uE > 1e3) && (this.undrawnSinceMs = XE) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && XE - this.undrawnSinceMs >= 2e3)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6031` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7091) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6031)

```diff
-           kk !== this.shown && (this.shown = kk, this.EA(kk))
+           EE !== this.shown && (this.shown = EE, this.DI(EE))
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6034` → after: `L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7094) · [Before (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6034)

```diff
-         ck.l.EA(Lk.k, kk), eU.restoring(kk)
+         DE.n.DI(eE.p, EE), zc.restoring(EE)
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6039` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7099) · [Before (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6039)

```diff
-           this.lA = kk, this.now = Rk, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.AI = EE, this.now = mE, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6049` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7109) · [Before (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6049)

```diff
-           (0, Sj.d)(kk) && Rk && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, bX.i)(EE) && mE && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6056` → after: `L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7116) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6056)

```diff
-           return null !== Rk && kk - Rk.atMs < 3e4 ? Rk : null
+           return null !== mE && EE - mE.atMs < 3e4 ? mE : null
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6066` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7126) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6066)

```diff
-               firstLostAtMs: null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.firstLostAtMs) && void 0 !== Rk ? Rk : kk.lostAtMs,
+               firstLostAtMs: null !== (mE = null === uE || void 0 === uE ? void 0 : uE.firstLostAtMs) && void 0 !== mE ? mE : EE.lostAtMs,
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6070` → after: `L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7130) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6070)

```diff
-             this.lA(`webgl_restored_${Yk}_${kk.delay}`, `WebGL2 context restored (${Yk}, wasm)`)
+             this.AI(`webgl_restored_${OE}_${EE.delay}`, `WebGL2 context restored (${OE}, wasm${(0,jX.h)()})`)
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6078` → after: `L7138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7138) · [Before (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6078)

```diff
-               rk = null === jk ? kk.delay : (0, nj.k)(this.now() - jk.firstLostAtMs),
+               uE = null === XE ? EE.delay : (0, hX.l)(this.now() - XE.firstLostAtMs),
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6080` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7140) · [Before (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6080)

```diff
-             this.lA(`webgl_rejoin_${Yk}_${rk}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.AI(`webgl_rejoin_${OE}_${uE}`, `WebGL2 context not restored: rejoining (wasm${(0,jX.h)()})`)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6088` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7148) · [Before (L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6088)

```diff
-             delay: (0, nj.k)(this.now() - kk),
+             delay: (0, hX.l)(this.now() - EE),
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6096` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7156) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6096)

```diff
-           this.deps = kk, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = EE, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6131` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7191) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6131)

```diff
-             rk = () => this.lastLostAtMs + Bj.d + 5e3,
+             uE = () => this.lastLostAtMs + oX.b + 5e3,
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6149` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7209) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6149)

```diff
-           const Rk = (0, Fj.f)(this.storage);
+           const mE = (0, sX.h)(this.storage);
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6167-L6168` → after: `L7227-L7228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7227-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7227-L7228) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6167-L6168)

```diff
-             } = (0, Fj.l)(kk, Rk - jk);
-             this.deps.lA(rk, Yk)
+             } = (0, sX.j)(EE, mE - XE);
+             this.deps.AI(uE, OE)
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6172` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7232) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6172)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Fj.c)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(sX.e)
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6175` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7235) · [Before (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6175)

```diff
-           this.storage.setItem(Fj.c, kk)
+           this.storage.setItem(sX.e, EE)
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6178-L6179` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7238-L7239) · [Before (L6178-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6178-L6179)

```diff
-         lA: Pr.reportRenderRecovery,
-         probe: () => Hj("rust_webgl1" === (0, Hw.K)()),
+         AI: ku.reportRenderRecovery,
+         probe: () => RX("rust_webgl1" === (0, wl.M)()),
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6208` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7268) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6208)

```diff
-       return kk === Rk ? rk : {
+       return EE === mE ? uE : {
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6217` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7277) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6217)

```diff
-       return Sc ??= Promise.all([jk.e(219), jk.e(110), jk.e(125), jk.e(296), jk.e(315), jk.e(200), jk.e(295), jk.e(132), jk.e(294), jk.e(116), jk.e(61), jk.e(199), jk.e(354), jk.e(353), jk.e(87)]).then((() => jk(55253))).then((kk => (lc = kk, Object.assign(globalThis, {
+       return Zq ??= Promise.all([XE.e(208), XE.e(104), XE.e(119), XE.e(296), XE.e(281), XE.e(189), XE.e(280), XE.e(110), XE.e(279), XE.e(58), XE.e(188), XE.e(340), XE.e(339), XE.e(83)]).then((() => XE(53950))).then((EE => (rq = EE, Object.assign(globalThis, {
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225-L6226` → after: `L7285-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7285-L7286) · [Before (L6225-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225-L6226)

```diff
-       return dc ??= jk.e(85).then((() => jk(56288))).catch((kk => {
-         throw dc = null, new kR.e(kk)
+       return kq ??= XE.e(81).then((() => XE(54766))).catch((EE => {
+         throw kq = null, new Em.b(EE)
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6251-L6252` → after: `L7311-L7312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7311-L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7311-L7312) · [Before (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6251-L6252)

```diff
-       Ic || (Ic = !0, Iw.g.setHost(new DA), (0, er.o)(), Ew.i.setFollower(ZC), Object.assign(globalThis, {
-         bloxdPreviews: Iw.g
+       Yq || (Yq = !0, il.e.setHost(new kc), (0, au.i)(), Hl.g.setFollower(IM), Object.assign(globalThis, {
+         bloxdPreviews: il.e
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6265` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7325) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6265)

```diff
-       Bc = !0, kA = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), RA = !kA, console.info(`${eT} starting`), kA && !(0, qr.c)(window.location.pathname) || TE(), bc || (bc = !0, (0, Lk.qb)(new mj(uA, MA, EA)), (0, Ek.q)(new hj), (0, Lk.nb)(n … [truncated]
+       Vq = !0, sc = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Rc = !sc, console.info(`${bq} starting`), sc && !(0, ju.d)(window.location.pathname) || wM(), nq || (nq = !0, (0, eE.lb)(new kX(HL, RL, nc)), (0, LE.q)(new rX), (0, eE.ib)(n … [truncated]
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7328) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268)

```diff
-         Rk = PT("ldbayn8f5tj", (() => {
+         mE = oq("cblch87d3f6", (() => {
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6270-L6271` → after: `L7330-L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7330-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7330-L7331) · [Before (L6270-L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6270-L6271)

```diff
-           return null !== (kk = null === (Rk = Nc) || void 0 === Rk ? void 0 : Rk.ws) && void 0 !== kk ? kk : null
-         }), kk, "xkfnmhdwet")
+           return null !== (EE = null === (mE = IC) || void 0 === mE ? void 0 : mE.ws) && void 0 !== EE ? EE : null
+         }), EE, "gchlkzoyps")
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6273` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7333) · [Before (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6273)

```diff
-         console.error(`${eT} probes`, rk)
+         console.error(`${bq} probes`, uE)
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6276` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7336) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276)

```diff
-         const kk = (0, tQ.o)(),
+         const EE = (0, Vp.n)(),
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6290` → after: `L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7350) · [Before (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6290)

```diff
-             lobby: null !== (Rk = jk.get("lobby")) && void 0 !== Rk ? Rk : null
+             lobby: null !== (mE = XE.get("lobby")) && void 0 !== mE ? mE : null
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6293` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7353) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6293)

```diff
-         if (kk) return (0, iR.j)(kk.game) && tC().request(), void qA(kk.game, kk.lobby);
+         if (EE) return (0, wm.k)(EE.game) && LM().request(), void mL(EE.game, EE.lobby);
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6299` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7359) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6299)

```diff
-               await (0, kR.j)(kk), vy = YC(new WebSocket(Rk)), null !== vy && Gw.b.setGame(null), lA()
+               await (0, Em.h)(EE), eI = WL(new WebSocket(mE)), null !== eI && hl.e.setGame(null), tc()
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6301` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7361) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6301)

```diff
-               console.error(`${eT} ?ws=${Rk} did not attach`, rk)
+               console.error(`${bq} ?ws=${mE} did not attach`, uE)
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6313-L6315` → after: `L7373-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7373-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7373-L7375) · [Before (L6313-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6313-L6315)

```diff
-         const yk = (0, Hw.ab)();
-         let Uk = await (0, Hw.V)();
-         if (lC(Uk) && (0, kj.f)(SC, Date.now(), kj.b)) {
+         const qE = (0, wl.db)();
+         let CE = await (0, wl.Z)();
+         if (mM(CE) && (0, mX.g)(XM, Date.now(), mX.d)) {
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6323` → after: `L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7383) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6323)

```diff
-               console.warn(`${eT} ${jk}: waiting for a WebGL context`);
+               console.warn(`${bq} ${XE}: waiting for a WebGL context`);
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6326` → after: `L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7386) · [Before (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6326)

```diff
-                   sleep: (kk, Rk) => (0, Aj.e)(kk, Rk).catch((() => {})),
+                   sleep: (EE, mE) => (0, IX.b)(EE, mE).catch((() => {})),
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6328` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7388) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6328)

```diff
-                     const kk = await (0, Hw.db)();
+                     const EE = await (0, wl.fb)();
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6330` → after: `L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7390) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330)

```diff
-                       lE: kk
+                       gL: EE
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6334` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7394) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334)

```diff
-                     const jk = (0, tR.l)("blockedAfterLoss" === Rk ? "graphicsLost" : "noContext");
+                     const XE = (0, fm.m)("blockedAfterLoss" === mE ? "graphicsLost" : "noContext");
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6348` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7408) · [Before (L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6348)

```diff
-                   detail: `${jk}; ${kk}`,
+                   detail: `${XE}; ${EE}`,
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6355` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7415) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6355)

```diff
-                 } : ((0, lR.i)("/"), null)
+                 } : ((0, ym.h)("/"), null)
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6358` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7418) · [Before (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6358)

```diff
-                 lE: Tk
+                 gL: UE
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6360` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7420) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6360)

```diff
-               if (!(0, Br.H)(Tk)) {
+               if (!(0, Ju.x)(UE)) {
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6362` → after: `L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7422) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6362)

```diff
-                 const kk = null !== (ck = null === Tk || void 0 === Tk ? void 0 : Tk.backend) && void 0 !== ck ? ck : "none";
+                 const EE = null !== (DE = null === UE || void 0 === UE ? void 0 : UE.backend) && void 0 !== DE ? DE : "none";
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6373` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7433) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6373)

```diff
-                 }), null !== Tk && (0, Hw.$)(Tk.backend)
+                 }), null !== UE && (0, wl.bb)(UE.backend)
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7442) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6382)

```diff
-           Uk = Rk.lE
+           CE = mE.gL
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7445) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6385)

```diff
-           const jk = (0, Br.H)(kk) ? qC(kk, Rk) : null;
+           const XE = (0, Ju.x)(EE) ? uM(EE, mE) : null;
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6387` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7447) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6387)

```diff
-           console.warn(`${eT} ${jk.detail}: picking again in ${dC} ms`), await new Promise((kk => {
+           console.warn(`${bq} ${XE.detail}: picking again in ${EM} ms`), await new Promise((EE => {
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6390-L6391` → after: `L7450-L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7450-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7450-L7451) · [Before (L6390-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6390-L6391)

```diff
-           const rk = await (0, Hw.db)();
-           if (!(0, Br.H)(rk)) {
+           const uE = await (0, wl.fb)();
+           if (!(0, Ju.x)(uE)) {
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6395-L6396` → after: `L7455-L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7455-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7455-L7456) · [Before (L6395-L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6395-L6396)

```diff
-               backend: null !== (Yk = null === rk || void 0 === rk ? void 0 : rk.backend) && void 0 !== Yk ? Yk : "none"
-             }), null !== rk && (0, Hw.$)(rk.backend)
+               backend: null !== (OE = null === uE || void 0 === uE ? void 0 : uE.backend) && void 0 !== OE ? OE : "none"
+             }), null !== uE && (0, wl.bb)(uE.backend)
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6400` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7460) · [Before (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6400)

```diff
-         if ((0, Pr.setCrashBackend)((0, Br.H)(Ak) ? "unsupported" : null !== (Rk = null === Ak || void 0 === Ak ? void 0 : Ak.backend) && void 0 !== Rk ? Rk : "none"), (0, Br.H)(Ak)) return function(kk) {
+         if ((0, ku.setCrashBackend)((0, Ju.x)(IE) ? "unsupported" : null !== (mE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== mE ? mE : "none"), (0, Ju.x)(IE)) return function(EE) {
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6407` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7467) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6407)

```diff
-           if (Yk && (0, MR.l)()) return (0, Pr.reportNoBackendRetry)("reload", Rk, jk, rk), void aC(`${jk}, again after ${dC} ms`);
+           if (OE && (0, EX.k)()) return (0, ku.reportNoBackendRetry)("reload", mE, XE, uE), void lM(`${XE}, again after ${EM} ms`);
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6410` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7470) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6410)

```diff
-             afterReload: String(MR.x)
+             afterReload: String(EX.r)
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6413` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7473) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6413)

```diff
-         if ((0, JY.s)("render")) try {
+         if ((0, YO.k)("render")) try {
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6416` → after: `L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7476) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6416)

```diff
-           } = await Promise.all([jk.e(110), jk.e(69)]).then((() => jk(7602)));
+           } = await Promise.all([XE.e(104), XE.e(65)]).then((() => XE(7608)));
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7481) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6421)

```diff
-         if ((0, JY.s)("renderlite")) try {
+         if ((0, YO.k)("renderlite")) try {
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6424` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7484) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6424)

```diff
-           } = await Promise.all([jk.e(351), jk.e(70)]).then((() => jk(56298)));
+           } = await Promise.all([XE.e(337), XE.e(66)]).then((() => XE(54777)));
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6429` → after: `L7489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7489) · [Before (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6429)

```diff
-         if ((0, JY.s)("stall")) try {
+         if ((0, YO.k)("stall")) try {
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6432` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7492) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6432)

```diff
-           } = await jk.e(79).then((() => jk(56301)));
+           } = await XE.e(75).then((() => XE(54780)));
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6437` → after: `L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7497) · [Before (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6437)

```diff
-         if ((0, JY.s)("spawn")) try {
+         if ((0, YO.k)("spawn")) try {
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7500) · [Before (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440)

```diff
-           } = await jk.e(78).then((() => jk(56310)));
+           } = await XE.e(74).then((() => XE(54786)));
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6443` → after: `L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7503) · [Before (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6443)

```diff
-               const Rk = (0, kR.i)();
+               const mE = (0, Em.f)();
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6448` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7508) · [Before (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6448)

```diff
-               return null !== (rk = null === (Yk = (0, kR.i)()) || void 0 === Yk ? void 0 : Yk.chunks.isLoaded(kk, Rk, jk)) && void 0 !== rk && rk
+               return null !== (uE = null === (OE = (0, Em.f)()) || void 0 === OE ? void 0 : OE.chunks.isLoaded(EE, mE, XE)) && void 0 !== uE && uE
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6454` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7514) · [Before (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6454)

```diff
-         if ((0, JY.s)("playercount")) try {
+         if ((0, YO.k)("playercount")) try {
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6457` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7517) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6457)

```diff
-           } = await Promise.all([jk.e(352), jk.e(67)]).then((() => jk(56312)));
+           } = await Promise.all([XE.e(338), XE.e(64)]).then((() => XE(54795)));
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6462` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7522) · [Before (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6462)

```diff
-         if ((0, JY.s)("renderprobe")) try {
+         if ((0, YO.k)("renderprobe")) try {
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6465` → after: `L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7525) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6465)

```diff
-           } = await jk.e(71).then((() => jk(56319)));
+           } = await XE.e(67).then((() => XE(54804)));
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6470-L6472` → after: `L7530-L7532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7530-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7530-L7532) · [Before (L6470-L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6470-L6472)

```diff
-         if ("webgl" === (null === Ak || void 0 === Ak ? void 0 : Ak.backend) && kA && "address" !== MR.r.reason) {
-           const kk = (0, HQ.e)(Ak);
-           null !== kk && (0, Rj.g)(kk)
+         if ("webgl" === (null === IE || void 0 === IE ? void 0 : IE.backend) && sc && "address" !== EX.m.reason) {
+           const EE = (0, Gp.c)(IE);
+           null !== EE && (0, XX.h)(EE)
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6474-L6477` → after: `L7534-L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7534-L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7534-L7539) · [Before (L6474-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6474-L6477)

```diff
-         const Ek = null !== (rk = null === Ak || void 0 === Ak ? void 0 : Ak.backend) && void 0 !== rk ? rk : null;
-         AU.adapter = null !== (Yk = null === Ak || void 0 === Ak ? void 0 : Ak.adapter) && void 0 !== Yk ? Yk : null, AU.boundAtMs = null, AU.indirectHangs = null, AU.restoresSkipped = null;
-         const Gk = !(0, Br.Hb)();
-         null === Ak || (0, Br.W)(Ak.reason) || console.info(`${eT} drawing with ${Ak.backend}: ${Ak.reason}`);
+         const cE = null !== (uE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== uE ? uE : null;
+         wI.adapter = null !== (OE = null === IE || void 0 === IE ? void 0 : IE.adapter) && void 0 !== OE ? OE : null, wI.boundAtMs = null, rC = null, wI.indirectHangs = null, wI.restoresSkipped = null;
+         const LE = !(0, Ju.Pb)();
+         GI = EE => {
+           hM(EE, pu.kd.WEBGPU, SX.d.losses, pu.kd.LOST, LE, cE)
+         }, null === IE || (0, Ju.O)(IE.reason) || console.info(`${bq} drawing with ${IE.backend}: ${IE.reason}`);
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6479` → after: `L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7541) · [Before (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6479)

```diff
-         tk("previews"), Xc(!0), (0, kR.p)((kk => {
+         BE("previews"), DC(!0), (0, Em.r)((EE => {
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6483` → after: `L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7545) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6483)

```diff
-               GU = kk.rasterText, iy = kk.setTextLocalPlayer, kk.setTextLocalPlayer(null !== (Rk = null === (jk = fy) || void 0 === jk ? void 0 : jk.info.playerDbId) && void 0 !== Rk ? Rk : null), LU = kk.drainTextRerasters, DU = kk.loadTextIcons, kk.warmText((() => HU)), kk.text … [truncated]
+               VI = EE.rasterText, PI = EE.setTextLocalPlayer, EE.setTextLocalPlayer(null !== (mE = null === (XE = AI) || void 0 === XE ? void 0 : XE.info.playerDbId) && void 0 !== mE ? mE : null), YI = EE.drainTextRerasters, kI = EE.loadTextIcons, EE.warmText((() => Dc)), EE.text … [truncated]
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6491` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7553) · [Before (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6491)

```diff
-             }), zU = kk.watchTouchWalkKeys(kR.i))
+             }), lc = EE.watchTouchWalkKeys(Em.f))
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6493-L6494` → after: `L7555-L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7555-L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7555-L7556) · [Before (L6493-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6493-L6494)

```diff
-         })), (0, kR.k)(pc).catch((kk => {
-           console.warn(`${eT} the game code did not load: a join asks again`, kk)
+         })), (0, Em.l)(mC).catch((EE => {
+           console.warn(`${bq} the game code did not load: a join asks again`, EE)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6498-L6500` → after: `L7560-L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7560-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7560-L7562) · [Before (L6498-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6498-L6500)

```diff
-         const Bk = "webgl" === Ek ? (0, gw.h)() : null;
-         null !== Bk && (0, gw.d)(Bk).catch((kk => {
-           console.warn(`${eT} WebGL2's ${Bk} look did not download: a join asks again`, kk)
+         const PE = "webgl" === cE ? (0, lU.d)() : null;
+         null !== PE && (0, lU.b)(PE).catch((EE => {
+           console.warn(`${bq} WebGL2's ${PE} look did not download: a join asks again`, EE)
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6503-L6504` → after: `L7565-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7565-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7565-L7566) · [Before (L6503-L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6503-L6504)

```diff
-         const lk = (0, YY.e)();
-         "loading" === (0, sR.s)() && (xk(), tk("load"));
+         const TE = (0, lO.d)();
+         "loading" === (0, nm.y)() && (KE(), BE("load"));
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6508-L6512` → after: `L7570-L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7570-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7570-L7574) · [Before (L6508-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508-L6512)

```diff
-               const Rk = null !== kk && void 0 !== kk ? kk : document.createElement("canvas");
-               Rk.id = "wasm-game-canvas", (0, Vw.n)();
-               const jk = (0, Pj.g)(),
-                 rk = (0, Pj.i)(jk);
-               Rk.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, iw.f)(Rk, rk), (0, Pj.e)(Rk, jk), Rk.width = rk.bufferWidth, Rk.height = rk.bufferHeight;
+               const mE = null !== EE && void 0 !== EE ? EE : document.createElement("canvas");
+               mE.id = "wasm-game-canvas", (0, tl.r)();
+               const XE = (0, YX.f)(),
+                 uE = (0, YX.h)(XE);
+               mE.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, al.h)(mE, uE), (0, YX.e)(mE, XE), mE.width = uE.bufferWidth, mE.height = uE.bufferHeight;
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6528` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6528)

```diff
-                   null === (kk = nU) || void 0 === kk || kk.glContextLost(jk, rk, null !== (Rk = null !== (Yk = !1 === (null === (Qk = qc) || void 0 === Qk ? void 0 : Qk.isStopped) ? qc.addDistanceInUse() : null) && void 0 !== Yk ? Yk : null === (wk = FE()) || void 0 === wk ? voi … [truncated]
+                   null === (EE = Xc) || void 0 === EE || EE.glContextLost(XE, uE, null !== (mE = null !== (OE = !1 === (null === (pE = dq) || void 0 === pE ? void 0 : pE.isStopped) ? dq.addDistanceInUse() : null) && void 0 !== OE ? OE : null === (lE = Ce()) || void 0 === lE ? voi … [truncated]
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6539` → after: `L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7601) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6539)

```diff
-             (0, Pr.showUnsupported)((0, tR.u)("fetch"), ST.e.fetch, `the previews did not load: ${String(uR)}`)
+             (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the previews did not load: ${String(Gm)}`)
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6543` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7605) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6543)

```diff
-         xk(), tk("loading" === (0, sR.s)() ? "load" : "build");
+         KE(), BE("loading" === (0, nm.y)() ? "load" : "build");
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6551` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7613) · [Before (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6551)

```diff
-             (0, Pr.showUnsupported)((0, tR.u)("fetch"), ST.e.fetch, `the ${null!==Ek&&void 0!==Ek?Ek:"client"} build did not load: ${String(uR)}`)
+             (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the ${null!==cE&&void 0!==cE?cE:"client"} build did not load: ${String(Gm)}`)
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6554-L6557` → after: `L7616-L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7616-L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7616-L7619) · [Before (L6554-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6554-L6557)

```diff
-         const Kk = (0, Hw.l)(),
-           Zk = !Kk && !0 !== Pk.m.getItem(WT),
-           Jk = !Kk && "loading" === (0, sR.s)();
-         tk("load"), await (0, Zw.e)(Sk, {
+         const bE = (0, wl.k)(),
+           jE = !bE && !0 !== nE.j.getItem(Hq),
+           RE = !bE && "loading" === (0, nm.y)();
+         BE("load"), await (0, Gl.b)(yE, {
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6559` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7621) · [Before (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6559)

```diff
-         }), Jk && !(0, sR.G)() && await (0, Zw.e)(Sk, {
+         }), RE && !(0, nm.M)() && await (0, Gl.b)(yE, {
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6564-L6567` → after: `L7626-L7629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7626-L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7626-L7629) · [Before (L6564-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6564-L6567)

```diff
-         const ik = (0, sR.m)();
-         if (!(0, sR.G)() && ("compile" === ik || "instantiate" === ik) && (0, sR.D)()) {
-           const kk = (0, sR.g)();
-           console.warn(`${eT} the wasm client did not ${ik} here (${kk}): loading it again`);
+         const NE = (0, nm.q)();
+         if (!(0, nm.M)() && ("compile" === NE || "instantiate" === NE) && (0, nm.I)()) {
+           const EE = (0, nm.f)();
+           console.warn(`${bq} the wasm client did not ${NE} here (${EE}): loading it again`);
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6594-L6597` → after: `L7656-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7656-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7656-L7659) · [Before (L6594-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6594-L6597)

```diff
-             sleep: kk => (0, Aj.e)(kk),
-             outOfMemory: () => (0, Tr.b)((0, sR.l)()),
-             retryable: sR.D,
-             stepDownMemory: () => "instantiate" !== (0, sR.m)() || !pC() || (0, ir.r)() ? "none" : "halve" === (0, ir.o)() ? "halved" : "spent",
+             sleep: EE => (0, IX.b)(EE),
+             outOfMemory: () => (0, Du.e)((0, nm.m)()),
+             retryable: nm.I,
+             stepDownMemory: () => "instantiate" !== (0, nm.q)() || !UM() || (0, vu.s)() ? "none" : "halve" === (0, vu.p)() ? "halved" : "spent",
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6604` → after: `L7666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7666) · [Before (L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6604)

```diff
-           } = Rk, Yk = rk ? kk : (0, sR.g)();
+           } = mE, OE = uE ? EE : (0, nm.f)();
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6616-L6621` → after: `L7678-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7678-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7678-L7683) · [Before (L6616-L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6616-L6621)

```diff
-         if (!(0, sR.G)()) {
-           (0, sR.E)() && "compile" !== ik && "instantiate" !== ik && Pk.m.setItem(WT, !0);
-           const kk = (0, sR.m)();
-           if (vk("instantiate" === kk || null === kk ? `instantiate_${Xk((0,sR.l)())}` : kk), "call" === kk) KE({
-             site: lr.B,
-             error: (0, sR.l)(),
+         if (!(0, nm.M)()) {
+           (0, nm.K)() && "compile" !== NE && "instantiate" !== NE && nE.j.setItem(Hq, !0);
+           const EE = (0, nm.q)();
+           if (xE("instantiate" === EE || null === EE ? `instantiate_${fE((0,nm.m)())}` : EE), "call" === EE) le({
+             site: Hu.q,
+             error: (0, nm.m)(),
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6625` → after: `L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7687) · [Before (L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6625)

```diff
-             const Rk = null !== kk && void 0 !== kk ? kk : "instantiate",
+             const mE = null !== EE && void 0 !== EE ? EE : "instantiate",
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6627` → after: `L7689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7689) · [Before (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6627)

```diff
-                 (0, Pr.showUnsupported)((0, tR.u)(Rk), ST.e[Rk], (0, sR.g)())
+                 (0, ku.showUnsupported)((0, fm.p)(mE), aU.c[mE], (0, nm.f)())
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6629` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7691) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6629)

```diff
-               rk = "compile" === ik || "instantiate" === ik ? ik : kk;
+               uE = "compile" === NE || "instantiate" === NE ? NE : EE;
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6631-L6635` → after: `L7693-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7693-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7693-L7697) · [Before (L6631-L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6631-L6635)

```diff
-               const kk = Nk || (0, Tr.b)((0, sR.l)());
-               if (kA && (kk && pC() ? !fk && "spent" !== (0, ir.o)(Date.now(), !0) : (0, MR.l)())) {
-                 const Rk = (0, sR.g)();
-                 return (0, Pr.reportLoadReload)((0, tR.u)(rk), ST.e[rk], Rk), aC(`the wasm client ${kk?"ran out of memory to":"did not"} ${rk} here (${Rk})`), null
-               }(0, Pr.showUnsupported)(kk ? "memory" : (0, tR.u)(rk), ST.e[rk], (0, sR.g)())
+               const EE = gE || (0, Du.e)((0, nm.m)());
+               if (sc && (EE && UM() ? !WE && "spent" !== (0, vu.p)(Date.now(), !0) : (0, EX.k)())) {
+                 const mE = (0, nm.f)();
+                 return (0, ku.reportLoadReload)((0, fm.p)(uE), aU.c[uE], mE), lM(`the wasm client ${EE?"ran out of memory to":"did not"} ${uE} here (${mE})`), null
+               }(0, ku.showUnsupported)(EE ? "memory" : (0, fm.p)(uE), aU.c[uE], (0, nm.f)())
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6637` → after: `L7699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7699) · [Before (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6637)

```diff
-               const kk = [Sk.url().href, WR.g.url().href];
+               const EE = [yE.url().href, am.h.url().href];
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6640` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7702) · [Before (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6640)

```diff
-                 error: (0, sR.g)(),
+                 error: (0, nm.f)(),
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6649-L6650` → after: `L7711-L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7711-L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7711-L7712) · [Before (L6649-L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6649-L6650)

```diff
-         0 === CA && (0, PR.K)(Sk.url()) && (0, Pr.reportUnstreamedCoreLoad)();
-         const uk = (0, sR.u)();
+         0 === vc && (0, Ym.P)(yE.url()) && (0, ku.reportUnstreamedCoreLoad)();
+         const wE = (0, nm.C)();
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6656` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/wasmPlay.js#L7718) · [Before (L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6656)

```diff
-             wasm: uk.FC()
+             wasm: wE.Hc()
```
