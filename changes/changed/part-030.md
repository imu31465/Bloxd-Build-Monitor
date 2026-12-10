# Changed — Bundle Modifications Report (Part 030 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `30 / 73` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 53. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3817` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817) · [Before (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817)

```diff
-           if (null !== this.coastFromMs && null === Cs.knockedAt && ss.ratio < 0) Cs.holdFrom ??= Ds, Ds = Math.min(null !== (Es = Cs.heldAt) && void 0 !== Es ? Es : Ds, Kn(Ds, Jn(Cs.holdFrom, ws))), Cs.heldAt = Ds;
+           if (null !== this.coastFromMs && null === pr.knockedAt && rr.ratio < 0) pr.holdFrom ??= Qr, Qr = Math.min(null !== (Zr = pr.heldAt) && void 0 !== Zr ? Zr : Qr, Rx(Qr, dx(pr.holdFrom, Wr))), pr.heldAt = Qr;
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839)

```diff
-           Os < 1 && (rs += .7 * Math.sin(Os * Math.PI)), this.drivers.place(ls, ss.item, null !== (cs = ss.scale) && void 0 !== cs ? cs : 1, ss.ratio < 0, gs, rs, Ds, ys, !Fs && null === Cs.knockedAt && !zs);
+           Ar < 1 && (lr += .7 * Math.sin(Ar * Math.PI)), this.drivers.place(Dr, rr.item, null !== (Vr = rr.scale) && void 0 !== Vr ? Vr : 1, rr.ratio < 0, Lr, lr, Qr, Fr, !ar && null === pr.knockedAt && !Cr);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842)

```diff
-           if ((Fs || zs) && us.hide(ms), !Is || !Fs && zs || Is.kind.hide(Is.slot), zs && !Fs) null === Is || void 0 === Is || Is.kind.write(Is.slot, gs, rs + .35 + .09 * Math.sin(this.nowMs / 260 + ls), Ds), null === (bs = this.water) || void 0 === bs || bs.hoverCar(gs, rs, Ds,  … [truncated]
+           if ((ar || Cr) && mr.hide(Kr), !fr || !ar && Cr || fr.kind.hide(fr.slot), Cr && !ar) null === fr || void 0 === fr || fr.kind.write(fr.slot, Lr, lr + .35 + .09 * Math.sin(this.nowMs / 260 + Dr), Qr), null === (Rr = this.water) || void 0 === Rr || Rr.hoverCar(Lr, lr, Qr,  … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3845-L3846` → after: `L3845-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846) · [Before (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846)

```diff
-             if (us.write(ms, gs, rs, Ds), null === Cs.knockedAt) this.carLights.car(ss.item, gs, rs, Ds, null !== (xs = ss.scale) && void 0 !== xs ? xs : 1, ss.ratio < 0);
-             else this.carLights.silhouette(ss.item, gs, rs, Ds, null !== (qs = ss.scale) && void 0 !== qs ? qs : 1);
+             if (mr.write(Kr, Lr, lr, Qr), null === pr.knockedAt) this.carLights.car(rr.item, Lr, lr, Qr, null !== (Er = rr.scale) && void 0 !== Er ? Er : 1, rr.ratio < 0);
+             else this.carLights.silhouette(rr.item, Lr, lr, Qr, null !== (Br = rr.scale) && void 0 !== Br ? Br : 1);
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848)

```diff
-               ns = null === Cs.knockedAt ? Us(ss, Gs, this.nowMs) || ws : 0;
+               xr = null === pr.knockedAt ? nr(rr, or, this.nowMs) || Wr : 0;
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850)

```diff
-             if (0 !== ns) this.blinkers.pair(ss.item, gs, rs, Ds, null !== (ks = ss.scale) && void 0 !== ks ? ks : 1, ns);
+             if (0 !== xr) this.blinkers.pair(rr.item, Lr, lr, Qr, null !== (Nr = rr.scale) && void 0 !== Nr ? Nr : 1, xr);
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3853` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853)

```diff
-             if (null === Cs.knockedAt && cs && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(ss.item, gs, rs, Ds, null !== (Qs = ss.scale) && void 0 !== Qs ? Qs : 1, -1), this.blinkers.pair(ss.item, gs, rs, Ds, null !== (Ms = ss.scale) && void 0 !== Ms ? Ms : 1, 1)
+             if (null === pr.knockedAt && Vr && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(rr.item, Lr, lr, Qr, null !== (Ur = rr.scale) && void 0 !== Ur ? Ur : 1, -1), this.blinkers.pair(rr.item, Lr, lr, Qr, null !== (zr = rr.scale) && void 0 !== zr ? zr : 1, 1)
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3900` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900)

```diff
-       return ss >= ws + 8 ? ss : ws + 8 * Math.exp((ss - ws - 8) / 8)
+       return rr >= Wr + 8 ? rr : Wr + 8 * Math.exp((rr - Wr - 8) / 8)
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4459` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459) · [Before (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.SP = !1, this.hold = new Bn, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.wE = !1, this.hold = new Ox, this.link = void 0, this.link = {
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4555` → after: `L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555)

```diff
-         this.SP || (this.hold.stop(), this.client.press(ss))
+         this.wE || (this.hold.stop(), this.client.press(rr))
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4559` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559)

```diff
-         if (this.SP) return;
+         if (this.wE) return;
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4576` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576)

```diff
-         if (this.SP || "level" !== Gs.screen || Gs.level.warn) return !1;
+         if (this.wE || "level" !== or.screen || or.level.warn) return !1;
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4581-L4582` → after: `L4581-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582) · [Before (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582)

```diff
-             Ks = null !== (us = Es[0]) && void 0 !== us ? us : 0,
-             bs = null !== (ns = Es[Es.length - 1]) && void 0 !== ns ? ns : ss.length - 1,
+             dr = null !== (mr = Zr[0]) && void 0 !== mr ? mr : 0,
+             Rr = null !== (xr = Zr[Zr.length - 1]) && void 0 !== xr ? xr : rr.length - 1,
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591)

```diff
-         if (this.SP) return;
+         if (this.wE) return;
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4614` → after: `L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614)

```diff
-         if (!this.SP) {
+         if (!this.wE) {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4634` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634)

```diff
-           level: "level" === ss.screen && this.levels.length > 0 ? ns(this.levels, this.levelIndex, null !== (ws = ss.level.warn) && void 0 !== ws ? ws : null) : null
+           level: "level" === rr.screen && this.levels.length > 0 ? xr(this.levels, this.levelIndex, null !== (Wr = rr.level.warn) && void 0 !== Wr ? Wr : null) : null
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4638` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638)

```diff
-         this.SP = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.wE = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4670-L4675` → after: `L4670-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675) · [Before (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675)

```diff
-     var Sn = Gs(1935),
-       tn = Gs(4772),
-       Rn = Gs(2090),
-       Wn = Gs(2437),
-       Vn = Gs(1773),
-       Ln = Gs(1481);
+     var bx = or(1920),
+       Gx = or(4869),
+       tx = or(2083),
+       ex = or(2439),
+       Ix = or(1767),
+       vx = or(1425);
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4685` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685)

```diff
-         className: `CdBig ${us}`,
+         className: `CdBig ${mr}`,
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4715` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715) · [Before (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715)

```diff
-           const us = `+${Gs.toLocaleString()}`;
+           const mr = `+${or.toLocaleString()}`;
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4742-L4743` → after: `L4742-L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743) · [Before (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743)

```diff
-         className: `CdCoin ${ws}`,
-         children: (0, Ln.jsx)(Wn.e, {
+         className: `CdCoin ${Wr}`,
+         children: (0, vx.jsx)(ex.b, {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759)

```diff
-         className: `CdBar ${ns}`,
+         className: `CdBar ${xr}`,
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777)

```diff
-         className: `CdPips CdPips-${us}`,
+         className: `CdPips CdPips-${mr}`,
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792)

```diff
-         className: `CdFStar ${ws}`,
+         className: `CdFStar ${Wr}`,
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4805` → after: `L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805)

```diff
-         className: `CdStarMini ${us}`,
+         className: `CdStarMini ${mr}`,
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838)

```diff
-       Ks && null === Zs.current && (Zs.current = null !== (Us = null === Es || void 0 === Es ? void 0 : Es.ui) && void 0 !== Us ? Us : null);
+       dr && null === Xr.current && (Xr.current = null !== (nr = null === Zr || void 0 === Zr ? void 0 : Zr.ui) && void 0 !== nr ? nr : null);
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851) · [Before (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851)

```diff
-         cs || (Gs(), Zs.current = null, bs(null !== (ss = null === Es || void 0 === Es ? void 0 : Es.link.takeTicket()) && void 0 !== ss ? ss : null))
+         Vr || (or(), Xr.current = null, Rr(null !== (rr = null === Zr || void 0 === Zr ? void 0 : Zr.link.takeTicket()) && void 0 !== rr ? rr : null))
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4854` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854)

```diff
-         className: xs ? `${us} CdWait` : us,
+         className: Er ? `${mr} CdWait` : mr,
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881)

```diff
-         className: `CdPill CdPill-${us} ${ns}`,
+         className: `CdPill CdPill-${mr} ${xr}`,
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4985` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985)

```diff
-                 us.press(`tab:${ws}`)
+                 mr.press(`tab:${Wr}`)
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4995` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995)

```diff
-               className: `CdBoardRow CdRank${ss.rank}${ss.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${rr.rank}${rr.me?" CdBoardMe":""}`,
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5017` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017)

```diff
-               children: Es.mine ? `${Es.mine.metres.toLocaleString()} m` : "no run yet"
+               children: Zr.mine ? `${Zr.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5098` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098)

```diff
-           "--acc": bs ? Jc : Gs
+           "--acc": Rr ? xV : or
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105)

```diff
-             colour: bs ? Jc : Gs
+             colour: Rr ? xV : or
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148)

```diff
-               children: ["NEXT: LEVEL ", null !== (ws = cs.campaignNext) && void 0 !== ws ? ws : 1]
+               children: ["NEXT: LEVEL ", null !== (Wr = Vr.campaignNext) && void 0 !== Wr ? Wr : 1]
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5155` → after: `L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155) · [Before (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155)

```diff
-           }) : `PLAY LEVEL ${null!==(Gs=cs.campaignNext)&&void 0!==Gs?Gs:1}`,
+           }) : `PLAY LEVEL ${null!==(or=Vr.campaignNext)&&void 0!==or?or:1}`,
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166)

```diff
-           status: cs.pitOpen ? cs.pitReady ? `${cs.pitReady} READY` : "POWER-UPS" : null !== (ns = cs.pitNote) && void 0 !== ns ? ns : "LOCKED",
+           status: Vr.pitOpen ? Vr.pitReady ? `${Vr.pitReady} READY` : "POWER-UPS" : null !== (xr = Vr.pitNote) && void 0 !== xr ? xr : "LOCKED",
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177)

```diff
-           status: cs.todayRank ? `YOU #${cs.todayRank} ${us[0]}` : "ALL-TIME BEST",
+           status: Vr.todayRank ? `YOU #${Vr.todayRank} ${mr[0]}` : "ALL-TIME BEST",
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193)

```diff
-         Ks = null !== (ws = null === Es || void 0 === Es || null === (Gs = Es.mine) || void 0 === Gs ? void 0 : Gs.rank) && void 0 !== ws ? ws : null;
+         dr = null !== (Wr = null === Zr || void 0 === Zr || null === (or = Zr.mine) || void 0 === or ? void 0 : or.rank) && void 0 !== Wr ? Wr : null;
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5221` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221)

```diff
-                 text: ns.best > 0 ? `${ns.best.toLocaleString()} M` : "SET A BEST!",
+                 text: xr.best > 0 ? `${xr.best.toLocaleString()} M` : "SET A BEST!",
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268)

```diff
-       const Es = null !== (ws = ns.play) && void 0 !== ws ? ws : null,
+       const Zr = null !== (Wr = xr.play) && void 0 !== Wr ? Wr : null,
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348)

```diff
-         children: [Ks ? Us : os(!0), (0, Ln.jsxs)("div", {
+         children: [dr ? nr : gr(!0), (0, vx.jsxs)("div", {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361)

```diff
-       const ns = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.rows.slice(0, 3)) && void 0 !== ws ? ws : [],
+       const xr = null !== (Wr = null === or || void 0 === or ? void 0 : or.rows.slice(0, 3)) && void 0 !== Wr ? Wr : [],
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5386` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386)

```diff
-             className: `CdTodayRow${1===ss.rank?" CdTodayFirst":""}${ss.rank<=3?` CdTodayRank${ss.rank}`:""}${ss.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===rr.rank?" CdTodayFirst":""}${rr.rank<=3?` CdTodayRank${rr.rank}`:""}${rr.me?" CdTodayMe":""}`,
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5398` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398)

```diff
-             className: "CdTodayRow CdTodayMe" + (Gs.mine && Gs.mine.rank <= 3 ? ` CdTodayRank${Gs.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (or.mine && or.mine.rank <= 3 ? ` CdTodayRank${or.mine.rank}` : ""),
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5407` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407) · [Before (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407)

```diff
-               children: Gs.mine ? `${Gs.mine.metres.toLocaleString()} m` : "no run yet"
+               children: or.mine ? `${or.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427)

```diff
-         className: `CdQuest${Gs?" CdQuestDaily":""}${ns?" CdQuestDone":""}${us?" CdQuestExtra":""}`,
+         className: `CdQuest${or?" CdQuestDaily":""}${xr?" CdQuestDone":""}${mr?" CdQuestExtra":""}`,
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           backgroundImage: `url(${us})`
+           backgroundImage: `url(${mr})`
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507)

```diff
-                 animationDelay: `${Qc[ws]}ms`
+                 animationDelay: `${NV[Wr]}ms`
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5512` → after: `L5512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512) · [Before (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512)

```diff
-                 "--at": `${ns}ms`
+                 "--at": `${xr}ms`
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523)

```diff
-                   animationDelay: `${ns}ms`
+                   animationDelay: `${xr}ms`
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5531-L5533` → after: `L5531-L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533) · [Before (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533)

```diff
-                       "--a": `${Gs}deg`,
-                       "--d": `${us}em`,
-                       "--r": `${cs}deg`,
+                       "--a": `${or}deg`,
+                       "--d": `${mr}em`,
+                       "--r": `${Vr}deg`,
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535)

```diff
-                       animationDelay: `${ns+ws%3*40}ms`
+                       animationDelay: `${xr+Wr%3*40}ms`
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5560` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560)

```diff
-           "--land": `${Qc[Gs]+Mc}ms`
+           "--land": `${NV[or]+UV}ms`
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591)

```diff
-       const Ks = ns.stars >= 3 && null !== (ws = ns.maxed) && void 0 !== ws ? ws : null,
+       const dr = xr.stars >= 3 && null !== (Wr = xr.maxed) && void 0 !== Wr ? Wr : null,
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5620` → after: `L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620)

```diff
-         className: `CdResult CdFin${Ks?" CdStarsMaxed":""}${"new"===Ks?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${dr?" CdStarsMaxed":""}${"new"===dr?" CdResultMaxed":""}`,
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5623` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623)

```diff
-           "--badge": `${lc}ms`
+           "--badge": `${zV}ms`
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649)

```diff
-             animationDelay: `${ks}ms`
+             animationDelay: `${Nr}ms`
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5662` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662)

```diff
-                   animationDelay: `${lc}ms`
+                   animationDelay: `${zV}ms`
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5830` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830)

```diff
-             text: null !== (ws = null !== (Gs = null === (us = cs.gate) || void 0 === us ? void 0 : us.head) && void 0 !== Gs ? Gs : cs.head) && void 0 !== ws ? ws : Ks.text,
+             text: null !== (Wr = null !== (or = null === (mr = Vr.gate) || void 0 === mr ? void 0 : mr.head) && void 0 !== or ? or : Vr.head) && void 0 !== Wr ? Wr : dr.text,
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839)

```diff
-               text: `${cs.metres.toLocaleString()}`,
+               text: `${Vr.metres.toLocaleString()}`,
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5902` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902)

```diff
-                 Es.press(`gate:${null!==(ss=null===(ws=cs.gate)||void 0===ws?void 0:ws.fix.id)&&void 0!==ss?ss:""}`)
+                 Zr.press(`gate:${null!==(rr=null===(Wr=Vr.gate)||void 0===Wr?void 0:Wr.fix.id)&&void 0!==rr?rr:""}`)
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5977` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977)

```diff
-             else if (ec.has(us.code)) us.repeat || Gs.press(`warn:${ws.choices[cs.current].id}`);
+             else if (fV.has(mr.code)) mr.repeat || or.press(`warn:${Wr.choices[Vr.current].id}`);
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6018` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018)

```diff
-                   Gs.press(`warn:${ss.id}`)
+                   or.press(`warn:${rr.id}`)
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047)

```diff
-       return `rgb(${Math.round((Gs>>16&255)*ws)}, ${Math.round((Gs>>8&255)*ws)}, ${Math.round((255&Gs)*ws)})`
+       return `rgb(${Math.round((or>>16&255)*Wr)}, ${Math.round((or>>8&255)*Wr)}, ${Math.round((255&or)*Wr)})`
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6057` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057)

```diff
-         ro: Ks
+         hn: dr
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6062` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062)

```diff
-           animationDuration: `${us}s`
+           animationDuration: `${mr}s`
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6072` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072)

```diff
-           "--carDashTilt": `${ns}deg`
+           "--carDashTilt": `${xr}deg`
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6076` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076) · [Before (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076)

```diff
-           children: void 0 === Ks ? bs : (0, Ln.jsx)("div", {
+           children: void 0 === dr ? Rr : (0, vx.jsx)("div", {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079)

```diff
-               transform: `rotateY(${Ks}deg)`
+               transform: `rotateY(${dr}deg)`
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6093` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093)

```diff
-         transform: `translate3d(${us*Gs}px, ${-ns*Gs}px, ${cs*Gs}px)`
+         transform: `translate3d(${mr*or}px, ${-xr*or}px, ${Vr*or}px)`
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6095-L6096` → after: `L6095-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096)

```diff
-         width: `${ss}px`,
-         height: `${Gs}px`,
+         width: `${rr}px`,
+         height: `${or}px`,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106)

```diff
-           style: Zs(Es, Ks, `translateZ(${bs/2}px)`, Tc)
+           style: Xr(Zr, dr, `translateZ(${Rr/2}px)`, kV)
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108)

```diff
-           style: Zs(Es, Ks, `rotateY(180deg) translateZ(${bs/2}px)`, hc)
+           style: Xr(Zr, dr, `rotateY(180deg) translateZ(${Rr/2}px)`, hV)
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110)

```diff
-           style: Zs(bs, Ks, `rotateY(90deg) translateZ(${Es/2}px)`, Sc)
+           style: Xr(Rr, dr, `rotateY(90deg) translateZ(${Zr/2}px)`, cV)
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6112` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112)

```diff
-           style: Zs(bs, Ks, `rotateY(-90deg) translateZ(${Es/2}px)`, tc)
+           style: Xr(Rr, dr, `rotateY(-90deg) translateZ(${Zr/2}px)`, bV)
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6114` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114)

```diff
-           style: Zs(Es, bs, `rotateX(90deg) translateZ(${Ks/2}px)`, Hc)
+           style: Xr(Zr, Rr, `rotateX(90deg) translateZ(${dr/2}px)`, OV)
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116)

```diff
-           style: Zs(Es, bs, `rotateX(-90deg) translateZ(${Ks/2}px)`, Rc)
+           style: Xr(Zr, Rr, `rotateX(-90deg) translateZ(${dr/2}px)`, GV)
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6139` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139)

```diff
-         ns = [Yc([0, -3.2, 0], [7, 1, 9], "#33363b"), Yc([0, -1.4, 0], [8, 2.6, 10], "#868c94"), Yc([-2.6, .9, 0], [3.2, 2, 9.4], ws), Yc([2.6, .9, 0], [3.2, 2, 9.4], ws), Yc([0, 1.2, 0], [2, 2.4, 8], Gs), Yc([0, 3, .6], [3.6, 1.4, ss >= 3 ? 5.4 : 4], ss >= 3 ? ws : "#2b2e33"), Y … [truncated]
+         xr = [JV([0, -3.2, 0], [7, 1, 9], "#33363b"), JV([0, -1.4, 0], [8, 2.6, 10], "#868c94"), JV([-2.6, .9, 0], [3.2, 2, 9.4], Wr), JV([2.6, .9, 0], [3.2, 2, 9.4], Wr), JV([0, 1.2, 0], [2, 2.4, 8], or), JV([0, 3, .6], [3.6, 1.4, rr >= 3 ? 5.4 : 4], rr >= 3 ? Wr : "#2b2e33"), J … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172)

```diff
-                 text: `${ws.index+1}/${ws.total}`,
+                 text: `${Wr.index+1}/${Wr.total}`,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6347` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347)

```diff
-         className: `CdUpgrade CdUpgrade-${ws}`,
+         className: `CdUpgrade CdUpgrade-${Wr}`,
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6355` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355)

```diff
-             ro: "speed" === ws ? void 0 : -58,
+             hn: "speed" === Wr ? void 0 : -58,
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6473` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473)

```diff
-                 children: [(0, Ln.jsx)(wE, {}), " ", Gs.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(ws=Gs.needs)&&void 0!==ws?ws:Gs.index} FIRST`]
+                 children: [(0, vx.jsx)(PV, {}), " ", or.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(Wr=or.needs)&&void 0!==Wr?Wr:or.index} FIRST`]
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6487` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487)

```diff
-             const cs = (null !== (ns = Gs.stripStart) && void 0 !== ns ? ns : 0) + ws;
+             const Vr = (null !== (xr = or.stripStart) && void 0 !== xr ? xr : 0) + Wr;
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6489` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489)

```diff
-               className: `CdLevelTile${cs===Gs.index?" Current":""}${ss.open?"":" Locked"}${ss.open&&ss.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${Vr===or.index?" Current":""}${rr.open?"":" Locked"}${rr.open&&rr.stars>=3?" Maxed":""}`,
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6604-L6606` → after: `L6604-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606) · [Before (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606)

```diff
-               ns.current.style.left = bs(Zs), cs.current.style.left = bs(Us + ws.fix), "catch" === ws.phase ? (Gs = "Coming", os = "TRAIN COMING!") : Zs > ws.zc + 2 ? (Gs = "Won", os = "YOU BEAT IT!") : ss >= 0 ? (Gs = "Lead", os = `YOU LEAD ${ss} m`) : (Gs = "Behind", os = `TRAI … [truncated]
-               const Ps = `${Gs}:${os}`;
-               Ps !== Ks && (Ks = Ps, us.current.className = `CdFreight CdFreight${Gs}`, Es.current.textContent = os)
+               xr.current.style.left = Rr(Xr), Vr.current.style.left = Rr(nr + Wr.fix), "catch" === Wr.phase ? (or = "Coming", gr = "TRAIN COMING!") : Xr > Wr.zc + 2 ? (or = "Won", gr = "YOU BEAT IT!") : rr >= 0 ? (or = "Lead", gr = `YOU LEAD ${rr} m`) : (or = "Behind", gr = `TRAI … [truncated]
+               const Sr = `${or}:${gr}`;
+               Sr !== dr && (dr = Sr, mr.current.className = `CdFreight CdFreight${or}`, Zr.current.textContent = gr)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6711` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711)

```diff
-         className: `CdLanes${Us?` CdLanes-${Us}`:""}${us?" CdLanesOut":""}`,
+         className: `CdLanes${nr?` CdLanes-${nr}`:""}${mr?" CdLanesOut":""}`,
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6716` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716) · [Before (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716)

```diff
-               className: `CdLanePip${Gs}${ss===cs?" CdLaneMe":""}`
+               className: `CdLanePip${or}${rr===Vr?" CdLaneMe":""}`
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6823` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823)

```diff
-                 keyLabel: `${us+1}`,
+                 keyLabel: `${mr+1}`,
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6859` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859)

```diff
-         className: `CdUpgrade CdPerk-${ws.id}`,
+         className: `CdUpgrade CdPerk-${Wr.id}`,
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6871` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871)

```diff
-                 rotate: `${Zs.tilt}deg`
+                 rotate: `${Xr.tilt}deg`
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6886` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886) · [Before (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886)

```diff
-             children: ws.next ? `Next: ${ws.next}` : ws.now
+             children: Wr.next ? `Next: ${Wr.next}` : Wr.now
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6911-L6912` → after: `L6911-L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912) · [Before (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912)

```diff
-     var oE = Gs(81),
-       ZE = Gs(22);
+     var RZ = or(79),
+       gZ = or(20);
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6923` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923) · [Before (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(ws=Gs.step)&&void 0!==ws?ws:0}${us?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(Wr=or.step)&&void 0!==Wr?Wr:0}${mr?" CdCopPulse-quiet":""}`,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6928` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928)

```diff
-           className: `CdCopSide CdCopSide-${us.kind} ${us.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${mr.kind} ${mr.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6941` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941)

```diff
-         className: `CdRival CdRival-${Gs.kind}${us?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${or.kind}${mr?" CdRivalHold":""}`,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943)

```diff
-           "--hold": `${null!==(ws=Gs.hold)&&void 0!==ws?ws:0}`
+           "--hold": `${null!==(Wr=or.hold)&&void 0!==Wr?Wr:0}`
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945)

```diff
-         children: ["cop" === Gs.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", Gs.who, " ", us ? "PULL OVER!" : ns ? "ram" === ns.kind ? "RAM!" : "BOX-IN!" : "cop" === Gs.kind ? `${Gs.gap} m behind` : Gs.gap >= 0 ? `${Gs.gap} m ahead` : `you lead by ${-Gs.gap} m`]
+         children: ["cop" === or.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", or.who, " ", mr ? "PULL OVER!" : xr ? "ram" === xr.kind ? "RAM!" : "BOX-IN!" : "cop" === or.kind ? `${or.gap} m behind` : or.gap >= 0 ? `${or.gap} m ahead` : `you lead by ${-or.gap} m`]
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972)

```diff
-                 className: `CdKeyPip${Gs}`
+                 className: `CdKeyPip${or}`
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6978` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978) · [Before (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978)

```diff
-                 children: null !== (ws = us.label) && void 0 !== ws ? ws : "KEY"
+                 children: null !== (Wr = mr.label) && void 0 !== Wr ? Wr : "KEY"
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6982` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982)

```diff
-             className: `CdFuel${Es?" CdFuelCrit":ns<=.25?" CdFuelLow":ns<=.5&&ns>.4?" CdFuelHalf":""}${Gs.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${Zr?" CdFuelCrit":xr<=.25?" CdFuelLow":xr<=.5&&xr>.4?" CdFuelHalf":""}${or.fuelFast?" CdFuelFast":""}`,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6989` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989) · [Before (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989)

```diff
-                 "--p": `${Math.round(100*ns)}%`
+                 "--p": `${Math.round(100*xr)}%`
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152)

```diff
-       } = (0, ZE.t)(["isTouchScreen"]);
+       } = (0, gZ.s)(["isTouchScreen"]);
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197)

```diff
-         Es = null !== (ws = Gs.finish) && void 0 !== ws ? ws : Gs.best;
+         Zr = null !== (Wr = or.finish) && void 0 !== Wr ? Wr : or.best;
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205)

```diff
-           os !== ws && ns.current && (ws = os, ns.current.textContent = os.toLocaleString(), ns.current.dataset.t = ns.current.textContent, null === (Zs = cs.current) || void 0 === Zs || Zs.style.setProperty("--p", `${Math.min(100,Es>0?os/Es*100:0)}%`));
+           gr !== Wr && xr.current && (Wr = gr, xr.current.textContent = gr.toLocaleString(), xr.current.dataset.t = xr.current.textContent, null === (Xr = Vr.current) || void 0 === Xr || Xr.style.setProperty("--p", `${Math.min(100,Zr>0?gr/Zr*100:0)}%`));
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261)

```diff
-       const [Es, Ks] = (0, Ps.useState)([]), bs = (0, Ps.useRef)(null), [os, Zs] = (0, Ps.useState)(0), Us = (0, Ps.useRef)(null !== (ws = null === us || void 0 === us ? void 0 : us.id) && void 0 !== ws ? ws : 0);
+       const [Zr, dr] = (0, Sr.useState)([]), Rr = (0, Sr.useRef)(null), [gr, Xr] = (0, Sr.useState)(0), nr = (0, Sr.useRef)(null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.id) && void 0 !== Wr ? Wr : 0);
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7328` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328)

```diff
-             transform: `translate(${Ks}px, ${bs}px) scale(0.5)`,
+             transform: `translate(${dr}px, ${Rr}px) scale(0.5)`,
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331)

```diff
-             transform: `translate(${Ks}px, ${bs-70}px) scale(1.4)`,
+             transform: `translate(${dr}px, ${Rr-70}px) scale(1.4)`,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7336` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336)

```diff
-             transform: `translate(${os}px, ${Zs}px) scale(0.6)`,
+             transform: `translate(${gr}px, ${Xr}px) scale(0.6)`,
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7407` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7407) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7407)

```diff
-         cs = (0, tn.e)(),
+         Vr = (0, Gx.d)(),
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7451` → after: `L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451)

```diff
-             }, `${Gs.result.kind}${Gs.result.metres}${Gs.result.coins}`), us && (0, Ln.jsx)(Xc, {
+             }, `${or.result.kind}${or.result.metres}${or.result.coins}`), mr && (0, vx.jsx)(TV, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7571` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571)

```diff
-             ws && !(0, Rn.isTypingInInput)() && (ss.stopPropagation(), ss.repeat || us || (0, Sn.j)() || ("dir" in ws ? Gs.browse(ws.dir, !0) : (Gs.press(ws.button), Gs.takeTicket())))
+             Wr && !(0, tx.isTypingInInput)() && (rr.stopPropagation(), rr.repeat || mr || (0, bx.p)() || ("dir" in Wr ? or.browse(Wr.dir, !0) : (or.press(Wr.button), or.takeTicket())))
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667)

```diff
-           return null !== (ss = rs) && void 0 !== ss && ss.readDrawnPosition(ns, Fs) ? Fs[0] - (null !== (ws = null === (Gs = cs) || void 0 === Gs ? void 0 : Gs.shiftAt(Fs[2])) && void 0 !== ws ? ws : 0) : null
+           return null !== (rr = lr) && void 0 !== rr && rr.readDrawnPosition(xr, ar) ? ar[0] - (null !== (Wr = null === (or = Vr) || void 0 === or ? void 0 : or.shiftAt(ar[2])) && void 0 !== Wr ? Wr : 0) : null
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7695` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695)

```diff
-           rs = ss, cs = new En(ss, ns), Es = new Ss(ss, ns), Ks = new wu(ss, ns), bs = new tw(ss, ns), os = new XG(ss), Zs = new Ds(ss, ns), Us = new Pn(ss, ns), qs = new On(ss), ks = new ow(ss), Cs = new Hw(ss, ns), ms = new Cw(ss), gs = new Ts(ss, ns), cs.water = Us, ss.setCros … [truncated]
+           lr = rr, Vr = new Zx(rr, xr), Zr = new br(rr, xr), dr = new rm(rr, xr), Rr = new bW(rr, xr), gr = new so(rr), Xr = new Qr(rr, xr), nr = new Ex(rr, xr), Br = new Ax(rr), Nr = new RW(rr), pr = new OW(rr, xr), Kr = new DW(rr), Lr = new hr(rr, xr), Vr.water = nr, rr.setCros … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7736-L7737` → after: `L7736-L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7736-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7736-L7737) · [Before (L7736-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7736-L7737)

```diff
-               var as;
-               if (null === (Ds = Us) || void 0 === Ds || Ds.set(vs.spans), null === (ys = qs) || void 0 === ys || ys.set(vs.spans, vs.centreX), vs.sand && vs.sand.length > 0 && void 0 !== vs.y) null === (as = ks) || void 0 === as || as.setSand(vs.sand, vs.centreX, vs.y);
+               var Hr;
+               if (null === (Qr = nr) || void 0 === Qr || Qr.set(Jr.spans), null === (Fr = Br) || void 0 === Fr || Fr.set(Jr.spans, Jr.centreX), Jr.sand && Jr.sand.length > 0 && void 0 !== Jr.y) null === (Hr = Nr) || void 0 === Hr || Hr.setSand(Jr.sand, Jr.centreX, Jr.y);
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762)

```diff
-                   return null !== (ss = null === (ws = ks) || void 0 === ws ? void 0 : ws.freightFront()) && void 0 !== ss ? ss : null
+                   return null !== (rr = null === (Wr = Nr) || void 0 === Wr ? void 0 : Wr.freightFront()) && void 0 !== rr ? rr : null
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7772` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772)

```diff
-               if (null === (Os = ks) || void 0 === Os || Os.ao(vs.x, vs.y, vs.z, vs.size, vs.growMs), vs.ball) null === (Ns = Cs) || void 0 === Ns || Ns.ball(vs.x, vs.y, vs.z, vs.size, vs.growMs, !0 === vs.lava, !0 === vs.meteor);
+               if (null === (Ar = Nr) || void 0 === Ar || Ar.jn(Jr.x, Jr.y, Jr.z, Jr.size, Jr.growMs), Jr.ball) null === (Tr = pr) || void 0 === Tr || Tr.ball(Jr.x, Jr.y, Jr.z, Jr.size, Jr.growMs, !0 === Jr.lava, !0 === Jr.meteor);
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7784` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784)

```diff
-               null === (Ts = gs) || void 0 === Ts || Ts.Ek(vs);
+               null === (hr = Lr) || void 0 === hr || hr.NS(Jr);
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7787` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787)

```diff
-               null === (hs = gs) || void 0 === hs || hs.setLights(vs.on, null !== (Ss = vs.shade) && void 0 !== Ss ? Ss : 1), null === (ts = cs) || void 0 === ts || ts.Ek(vs);
+               null === (cr = Lr) || void 0 === cr || cr.setLights(Jr.on, null !== (br = Jr.shade) && void 0 !== br ? br : 1), null === (Gr = Vr) || void 0 === Gr || Gr.NS(Jr);
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790)

```diff
-               Hs.freight(null), null === (Rs = ks) || void 0 === Rs || Rs.clear(), null === (Ws = Cs) || void 0 === Ws || Ws.clear(), null === (Vs = ms) || void 0 === Vs || Vs.clear(), null === (Ls = cs) || void 0 === Ls || Ls.Ek(vs);
+               kr.freight(null), null === (tr = Nr) || void 0 === tr || tr.clear(), null === (er = pr) || void 0 === er || er.clear(), null === (Ir = Kr) || void 0 === Ir || Ir.clear(), null === (vr = Vr) || void 0 === vr || vr.NS(Jr);
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799) · [Before (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799)

```diff
-               null === (ps = cs) || void 0 === ps || ps.Ek(vs)
+               null === (Mr = Vr) || void 0 === Mr || Mr.NS(Jr)
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7808` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808)

```diff
-               Os = Math.abs(Gs) > 120 ? Os : Os + (Math.max(0, Gs) - Os) * Math.min(1, ss / 120)
+               Ar = Math.abs(or) > 120 ? Ar : Ar + (Math.max(0, or) - Ar) * Math.min(1, rr / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L1-L2)

```diff
- export const id = 14;
- export const ids = [14, 15];
+ export const id = 15;
+ export const ids = [15, 16];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   42490: (ss, ws, Gs) => {
+   64074: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var us = Gs(42493);
+     var mr = or(44179);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const ws = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
+         const Wr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29)

```diff
-         cs[Ks] = ws - Es[0], cs[Ks + 1] = Gs - Es[1], cs[Ks + 2] = ns - Es[2], cs[Ks + us.g] = 0, this.pool.markDirty(ss)
+         Vr[dr] = Wr - Zr[0], Vr[dr + 1] = or - Zr[1], Vr[dr + 2] = xr - Zr[2], Vr[dr + mr.i] = 0, this.pool.markDirty(rr)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[ss * us.e + us.g] = 1, this.pool.markDirty(ss)
+         this.pool.records[rr * mr.e + mr.i] = 1, this.pool.markDirty(rr)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   43416: (ss, ws, Gs) => {
+   64088: (rr, Wr, or) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var Es = Gs(42490);
+     var Zr = or(64074);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90)

```diff
-         if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
+         if (rr.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${rr.id} with < 2 waypoints`);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92)

```diff
-         if (!ws) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
+         if (!Wr) return void(this.unshown.has(rr.itemName) || (this.unshown.add(rr.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${rr.itemName}"`)));
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162)

```diff
-         null === (ss = this.pipeVisualizer) || void 0 === ss || ss.mC()
+         null === (rr = this.pipeVisualizer) || void 0 === rr || rr.hK()
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167)

```diff
-         const bs = null === (Ks = this.api.Lcs(ss)) || void 0 === Ks ? void 0 : Ks.name;
+         const Rr = null === (dr = this.api.iH(rr)) || void 0 === dr ? void 0 : dr.name;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171)

```diff
-     var Us = Gs(43425);
+     var nr = or(64095);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189)

```diff
-         vo: () => {
-           us.mC()
+         yn: () => {
+           mr.hK()
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196)

```diff
-   43432: (ss, ws, Gs) => {
+   64100: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L200` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L199-L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200)

```diff
-       h: () => Ks
+       f: () => Zr,
+       i: () => dr
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202)

```diff
-     var us = Gs(43434),
+     var mr = or(64103),
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218)

```diff
-         const cs = us.i[ws];
+         const Vr = mr.d[Wr];
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224)

```diff
-         } = us.e[cs];
-         this.bo({
+         } = mr.b[Vr];
+         this.Un({
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236)

```diff
-         const ns = us.k[ws];
+         const xr = mr.e[Wr];
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             }), null === this.view.reward) this.bo({
+             }), null === this.view.reward) this.Un({
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244)

```diff
-             reward: null !== (cs = this.queued.shift()) && void 0 !== cs ? cs : null
+             reward: null !== (Vr = this.queued.shift()) && void 0 !== Vr ? Vr : null
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-           this.rewardTimer = null, this.bo({
+           this.rewardTimer = null, this.Un({
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260)

```diff
-             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
+             reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268)

```diff
-         this.view = ss, ns.j.bo(cs, ss)
+         this.view = rr, xr.l.Un(Vr, rr)
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272)

```diff
-   43425: (ss, ws, Gs) => {
+   64095: (rr, Wr, or) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276)

```diff
-     var us = Gs(67);
+     var mr = or(68);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283)

```diff
-     var Ks = Gs(2010),
-       bs = Gs(4428),
-       os = Gs(3925),
-       Zs = Gs(43432);
+     var dr = or(1992),
+       Rr = or(4485),
+       gr = or(3976),
+       Xr = or(64100);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291)

```diff
-           !ss || ws || Ps || "loading" === Us || (ws = !0, (0, Ks.d)({
+           !rr || Wr || Sr || "loading" === nr || (Wr = !0, (0, dr.g)({
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296)

```diff
-         qs = new Zs.h;
+         Br = new Xr.i;
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300)

```diff
-           Gs.e(187).then((() => Gs(57635))).then((ss => {
+           or.e(195).then((() => or(66473))).then((rr => {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304)

```diff
-             Ps || (ks = (0, os.Z)((0, us.createElement)(ws, {
+             Sr || (Nr = (0, gr.P)((0, mr.createElement)(Wr, {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308)

```diff
-             Ps || (Us = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bs.g)(ss) ? " (chunk load failed)" : ""), ss))
+             Sr || (nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Rr.d)(rr) ? " (chunk load failed)" : ""), rr))
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321)

```diff
-   43434: (ss, ws, Gs) => {
+   64103: (rr, Wr, or) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L324-L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L326) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L324-L326)

```diff
-       i: () => us,
-       k: () => Ks,
-       m: () => Es
+       h: () => Zr
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393)

```diff
-       text: `A free ${ns} is waiting for you`,
+       text: `A free ${xr} is waiting for you`,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397)

```diff
-       text: `Here's your ${ns}`,
+       text: `Here's your ${xr}`,
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404)

```diff
-     us.flatMap((ss => [...cs[ss].steps.map((ws => `${ss}:${ws.key}`)), `${ss}:done`]))
+     mr.flatMap((rr => [...Vr[rr].steps.map((Wr => `${rr}:${Wr.key}`)), `${rr}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L1-L2)

```diff
- export const id = 15;
- export const ids = [15];
+ export const id = 16;
+ export const ids = [16];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   43432: (ss, ws, Gs) => {
+   64100: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L7-L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L8)

```diff
-       h: () => Ks
+       f: () => Zr,
+       i: () => dr
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10)

```diff
-     var us = Gs(43434),
+     var mr = or(64103),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26)

```diff
-         const cs = us.i[ws];
+         const Vr = mr.d[Wr];
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32)

```diff
-         } = us.e[cs];
-         this.bo({
+         } = mr.b[Vr];
+         this.Un({
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const ns = us.k[ws];
+         const xr = mr.e[Wr];
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.bo({
+             }), null === this.view.reward) this.Un({
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (cs = this.queued.shift()) && void 0 !== cs ? cs : null
+             reward: null !== (Vr = this.queued.shift()) && void 0 !== Vr ? Vr : null
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.bo({
+           this.rewardTimer = null, this.Un({
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
+             reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = ss, ns.j.bo(cs, ss)
+         this.view = rr, xr.l.Un(Vr, rr)
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   43425: (ss, ws, Gs) => {
+   64095: (rr, Wr, or) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var us = Gs(67);
+     var mr = or(68);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var Ks = Gs(2010),
-       bs = Gs(4428),
-       os = Gs(3925),
-       Zs = Gs(43432);
+     var dr = or(1992),
+       Rr = or(4485),
+       gr = or(3976),
+       Xr = or(64100);
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !ss || ws || Ps || "loading" === Us || (ws = !0, (0, Ks.d)({
+           !rr || Wr || Sr || "loading" === nr || (Wr = !0, (0, dr.g)({
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         qs = new Zs.h;
+         Br = new Xr.i;
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           Gs.e(187).then((() => Gs(57635))).then((ss => {
+           or.e(195).then((() => or(66473))).then((rr => {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             Ps || (ks = (0, os.Z)((0, us.createElement)(ws, {
+             Sr || (Nr = (0, gr.P)((0, mr.createElement)(Wr, {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             Ps || (Us = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bs.g)(ss) ? " (chunk load failed)" : ""), ss))
+             Sr || (nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Rr.d)(rr) ? " (chunk load failed)" : ""), rr))
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   43434: (ss, ws, Gs) => {
+   64103: (rr, Wr, or) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L132-L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L134) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L132-L134)

```diff
-       i: () => us,
-       k: () => Ks,
-       m: () => Es
+       h: () => Zr
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${ns} is waiting for you`,
+       text: `A free ${xr} is waiting for you`,
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${ns}`,
+       text: `Here's your ${xr}`,
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     us.flatMap((ss => [...cs[ss].steps.map((ws => `${ss}:${ws.key}`)), `${ss}:done`]))
+     mr.flatMap((rr => [...Vr[rr].steps.map((Wr => `${rr}:${Wr.key}`)), `${rr}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L1-L2)

```diff
- export const id = 16;
- export const ids = [16];
+ export const id = 17;
+ export const ids = [17];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   43442: (ss, ws, Gs) => {
+   64112: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1-L2)

```diff
- export const id = 17;
- export const ids = [17];
+ export const id = 18;
+ export const ids = [18];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   40883: (ss, ws, Gs) => {
+   64125: (rr, Wr, or) => {
+     var mr = {
+       "./breach-zero-uncaught.webp": 64129,
+       "./breach-zero.webp": 64132,
+       "./brood-father-uncaught.webp": 64136,
+       "./brood-father.webp": 64142,
+       "./carousel-uncaught.webp": 64147,
+       "./carousel.webp": 64156,
+       "./deadlock-uncaught.webp": 64158,
+       "./deadlock.webp": 64166,
+       "./doom-warlord-uncaught.webp": 64172,
+       "./doom-warlord.webp": 64179,
+       "./frost-revenant-uncaught.webp": 64185,
+       "./frost-revenant.webp": 64193,
+       "./hollow-choir-uncaught.webp": 64201,
+       "./hollow-choir.webp": 64204,
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L7-L8` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L75) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L7-L8)

```diff
-       e: () => rs,
-       h: () => Ds,
+       g: () => Qr,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L11` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L11)

```diff
-     var us = Gs(1294),
+     var mr = or(1247),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L13-L15` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L80-L82) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L13-L15)

```diff
-       cs = Gs(67),
-       Es = Gs(81),
-       Ks = Gs(1631),
+       Vr = or(68),
+       Zr = or(79),
+       dr = or(1625),
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L17-L21` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L84-L88) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L17-L21)

```diff
-       os = Gs(1629),
-       Zs = Gs(1469),
-       Us = Gs(1389),
-       Ps = Gs(40890),
-       xs = Gs(1481);
+       gr = or(1618),
+       Xr = or(1407),
+       nr = or(1329),
+       Sr = or(40722),
+       Er = or(1425);
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L24-L26` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91-L93) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L24-L26)

```diff
-       const [ws, Gs] = (0, cs.useState)((() => (0, Ps.n)(ss)));
-       return (0, cs.useEffect)((() => (Gs((0, Ps.n)(ss)), (0, Ps.I)((() => {
-         Gs((0, Ps.n)(ss))
+       const [Wr, or] = (0, Vr.useState)((() => (0, Sr.s)(rr)));
+       return (0, Vr.useEffect)((() => (or((0, Sr.s)(rr)), (0, Sr.I)((() => {
+         or((0, Sr.s)(rr))
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L45` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L112) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L45)

```diff
-       const Gs = (0, Ps.q)(ss),
+       const or = (0, Sr.u)(rr),
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L47` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L114) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L47)

```diff
-       return !Gs.slice(us + 1).some((ws => (0, Ps.v)(ss, ws)))
+       return !or.slice(mr + 1).some((Wr => (0, Sr.y)(rr, Wr)))
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L57` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L124) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L57)

```diff
-       const bs = ws && (0, Ps.t)(ns, cs),
+       const Rr = Wr && (0, Sr.x)(xr, Vr),
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L59` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L59)

```diff
-         Us = Es ? us : Gs;
+         nr = Zr ? mr : or;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L62` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L129) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L62)

```diff
-         null === Ks || void 0 === Ks || Ks(), (0, Ps.r)(ns, cs)
+         null === dr || void 0 === dr || dr(), (0, Sr.w)(xr, Vr)
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L64-L65` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L131-L132) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L64-L65)

```diff
-         (0, Ps.m)(ns)
-       }), (0, Zs.m)("popup", null !== Us && void 0 !== Us ? Us : Gs, xs, ws && null !== Us, null, bs ? void 0 : "controller:menusSkipTutorial")
+         (0, Sr.o)(xr)
+       }), (0, Xr.s)("popup", null !== nr && void 0 !== nr ? nr : or, Er, Wr && null !== nr, null, Rr ? void 0 : "controller:menusSkipTutorial")
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L78` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L145) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78)

```diff
-       } = (0, Us.B)(), Ks = Ms(ws, Gs);
+       } = (0, nr.v)(), dr = zr(Wr, or);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L85` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L152) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L85)

```diff
-           children: [(0, Ps.t)(ws, Gs) && (0, xs.jsx)(bs.k, {
+           children: [(0, Sr.x)(Wr, or) && (0, Er.jsx)(Rr.g, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L88` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L155) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L88)

```diff
-               null === cs || void 0 === cs || cs(), (0, Ps.r)(ws, Gs)
+               null === Vr || void 0 === Vr || Vr(), (0, Sr.w)(Wr, or)
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L91` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L158) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91)

```diff
-           }), !ns && (0, xs.jsx)(bs.h, {
+           }), !xr && (0, Er.jsx)(Rr.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L94` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L161) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L94)

```diff
-               (0, Ps.f)(Gs)
+               (0, Sr.g)(or)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L98` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L165) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L98)

```diff
-           }), !Ks && (0, xs.jsx)(bs.k, {
+           }), !dr && (0, Er.jsx)(Rr.g, {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L101` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L168) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L101)

```diff
-               (0, Ps.m)(ws)
+               (0, Sr.o)(Wr)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L172` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L239) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L172)

```diff
-       } = (0, Ks.c)({
+       } = (0, dr.e)({
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L276` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L343) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L276)

```diff
-   42522: (ss, ws, Gs) => {
+   64264: (rr, Wr, or) => {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L282-L283` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L349-L350) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L282-L283)

```diff
-         this.bo = ss, this.beforeOpen = ws, this.afterClose = Gs, this.open = !1, this.SP = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.SP && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.Un = rr, this.beforeOpen = Wr, this.afterClose = or, this.open = !1, this.wE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.wE && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L301` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L368) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301)

```diff
-         this.open = !1, this.emit(), this.SP = !0
+         this.open = !1, this.emit(), this.wE = !0
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L307` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L374) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307)

```diff
-         this.SP || (this.snapshot = this.buildSnapshot(), this.bo(this.snapshot))
+         this.wE || (this.snapshot = this.buildSnapshot(), this.Un(this.snapshot))
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L311-L326` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L378-L380) · [Before (L311-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L311-L326)

```diff
-   40890: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       D: () => Rs,
-       F: () => hs,
-       I: () => Ws,
-       b: () => bs,
-       f: () => Is,
-       j: () => Ks,
-       m: () => Ts,
-       n: () => zs,
-       q: () => rs,
-       r: () => Hs,
-       t: () => Bs,
-       v: () => Fs,
-       w: () => Ss,
-       z: () => ts
+   64120: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => no
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L328-L352` → after: `L382-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L382-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L400) · [Before (L328-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L328-L352)

```diff
-     var us = Gs(41);
-     const ns = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       cs = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Es = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       Ks = cs.filter((ss => "docsButton" !== ss)),
-       bs = Es.filter((ss => "aiHelperButton" !== ss)),
-       os = "codeEditorTutorials",
-       Zs = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       Us = {
-         welcome: "welcomeComplete",
- ... (9 more removed lines; see GitHub link above)
+     var mr = or(68);
+     var xr = or(20),
+       Vr = or(2436),
+       Zr = or(25),
+       dr = or(3976),
+       Rr = or(1247),
+       gr = or.n(Rr),
+       Xr = or(1725),
+       nr = or(1329),
+       Sr = or(6268),
+       Er = or(1749),
+       Br = or(1733),
+       Nr = or(2439),
+       Ur = or(1618),
+       zr = or(2286),
+       Dr = or(2376),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L355-L358` → after: `L403-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L403-L406) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L355-L358)

```diff
-     function Cs() {
-       ls.forEach((ss => {
-         ss()
-       }))
+     function Qr(rr, Wr) {
+       const or = Wr ? rr : `${rr}-uncaught`,
+         mr = (0, pr.d)(Lr, or);
+       return void 0 !== mr || lr.has(or) || (lr.add(or), console.warn(`Containment Breach has no mugshot ${or}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), mr
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L361-L373` → after: `L412-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L412-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L412-L458) · [Before (L361-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L361-L373)

```diff
-     function ms() {
-       if (!Ps) {
-         const ss = us.f.getItem(os);
-         Ps = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ss && null !== ss ? ss : {}
-         }
-       }
-       return Ps
+     function Ar(rr) {
+       let {
+         open: Wr,
+         onDismiss: or,
+         title: mr,
+         className: xr,
+         decor: Vr,
+         headerExtra: Zr,
+         status: dr,
+         statusRefused: Rr = !1,
+         children: Xr
+       } = rr;
+       const nr = `${xr}Title`;
+       return (0, Fr.jsx)(Sr.c, {
+         show: Wr,
+         close: or,
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L377-L381` → after: `L462-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L462-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L462-L468) · [Before (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L377-L381)

```diff
-       const ws = ms();
-       ws[ss] || (Ps = {
-         ...ws,
-         [ss]: !0
-       }, us.f.setItem(os, Ps))
+       let {
+         itemName: Wr
+       } = rr;
+       return (0, Fr.jsx)(Nr.b, {
+         itemName: Wr,
+         amount: 0
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L385` → after: `L472-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L472-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L472-L487) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L385)

```diff
-       return "docsOverview" === ss ? cs : "aiHelperOverview" === ss ? Es : xs ? ns[xs] : []
+       let {
+         anomalyId: Wr,
+         caught: or
+       } = rr;
+       const xr = (0, mr.useRef)(null);
+       return (0, Er.e)(xr, !or), (0, Fr.jsx)("span", {
+         ref: xr,
+         className: gr()("BoardMugshot", {
+           Uncaught: !or
+         }),
+         children: (0, Fr.jsx)("img", {
+           src: Qr(Wr, or),
+           alt: "",
+           draggable: !1
+         })
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L389` → after: `L491-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L491-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L491-L518) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L389)

```diff
-       return ("worldCodeButton" !== ss || !ms().worldCodeIntroShown) && !Ms.has(ss)
+       let {
+         itemName: Wr,
+         amount: or,
+         held: mr,
+         inTile: xr = !1
+       } = rr;
+       return (0, Fr.jsx)(Ur.e, {
+         delayShow: 200,
+         hoverOnly: xr,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, Fr.jsx)(hr, {
+           itemName: Wr,
+           amount: or,
+           held: mr
+         }),
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L394` → after: `L524-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L524-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L524-L595) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L394)

```diff
-       return (null === (ws = Qs) || void 0 === ws ? void 0 : ws.name) === ss ? Qs.stepsDone : qs
+       let {
+         itemName: or,
+         amount: mr,
+         held: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, nr.v)(), Zr = (0, Dr.h)("itemInfo", (rr => rr[or])), {
+         lore: dr,
+         droppedBy: Rr
+       } = function(rr) {
+         if ("string" !== typeof rr) return {
+           lore: rr,
+           droppedBy: null
+         };
+         const Wr = kr.exec(rr);
+ ... (56 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L397-L403` → after: `L598-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L598-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L598-L624) · [Before (L397-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L397-L403)

```diff
-     function Fs(ss, ws) {
-       if (! function(ss) {
-           return Qs ? Qs.name === ss : "welcome" === ss
-         }(ss) || !Ds(ws) || ys(ss).has(ws)) return !1;
-       if (Qs) return !0;
-       const Gs = Zs[ws];
-       return Gs ? !ms()[Gs] || ks.has(ws) : !ms()[Us[ss]]
+     function cr(rr) {
+       let {
+         icon: Wr,
+         name: or,
+         selected: mr,
+         locked: xr,
+         className: Vr,
+         buttonRef: Zr,
+         onSelect: dr,
+         children: Rr
+       } = rr;
+       return (0, Fr.jsxs)("button", {
+         ref: Zr,
+         type: "button",
+         className: gr()("BoardTile", Vr, {
+           Selected: mr,
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L407-L408` → after: `L628-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L628-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L628-L647) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L407-L408)

```diff
-       var ws;
-       return null !== (ws = rs(ss).find((ws => Fs(ss, ws)))) && void 0 !== ws ? ws : null
+       let {
+         icon: Wr,
+         name: or,
+         children: mr
+       } = rr;
+       return (0, Fr.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, Fr.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: Wr
+         }), (0, Fr.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, Fr.jsx)("h3", {
+             children: or
+           }), (0, Fr.jsx)("span", {
+             className: "BoardDetailStatus",
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L412-L413` → after: `L651-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L651-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L651-L680) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L412-L413)

```diff
-       var ws;
-       gs(Us[ss]), (null === (ws = Qs) || void 0 === ws ? void 0 : ws.name) === ss && (Qs = null)
+       let {
+         coins: Wr,
+         children: or
+       } = rr;
+       return (0, Fr.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, Fr.jsx)(Or, {
+           itemName: Cr,
+           amount: Wr
+         }), or]
+       })
+     }
+     var tr = or(64264);
+     const er = "containmentCodexView";
+     class Ir extends tr.e {
+       constructor() {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L417-L421` → after: `L700-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L700-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L700-L709) · [Before (L417-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L417-L421)

```diff
-       const ws = (Qs ? [Qs.name] : ["welcome", "docsOverview"]).find((ws => zs(ws) === ss));
-       if (!ws) return;
-       ys(ws).add(ss);
-       const Gs = Zs[ss];
-       Gs && (gs(Gs), Qs || ks.add(ss)), null === zs(ws) && Os(ws), Cs()
+       let {
+         entry: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, nr.v)();
+       return (0, Fr.jsx)("span", {
+         className: gr()("BoardBadge", Mr[Wr.codexEntryState]),
+         children: or(Jr[Wr.codexEntryState])
+       })
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L424-L429` → after: `L712-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L712-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L712-L716) · [Before (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L424-L429)

```diff
-     function es(ss, ws) {
-       const Gs = rs(ss),
-         us = ys(ss);
-       for (let ns = Gs.indexOf(ws) - 1; ns >= 0; ns--)
-         if (us.has(Gs[ns]) && Ds(Gs[ns])) return Gs[ns];
-       return null
+     function ur(rr) {
+       const {
+         t: Wr
+       } = (0, nr.v)();
+       return "codexUnidentified" === rr.codexEntryState ? Wr(`${ar}:codexUnidentifiedName`) : rr.codexEntryName
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L432-L433` → after: `L719-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L719-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L719-L736) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L432-L433)

```diff
-     function Bs(ss, ws) {
-       return null !== es(ss, ws)
+     function Tr(rr) {
+       let {
+         entry: Wr
+       } = rr;
+       return "codexUnidentified" === Wr.codexEntryState ? (0, Fr.jsx)(fr, {
+         itemName: "Book"
+       }) : (0, Fr.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, Fr.jsx)(wr, {
+           anomalyId: Wr.codexEntryId,
+           caught: "codexContained" === Wr.codexEntryState
+         }), (0, Fr.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L436-L438` → after: `L739-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L739-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L739-L765) · [Before (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L436-L438)

```diff
-     function Hs(ss, ws) {
-       const Gs = es(ss, ws);
-       Gs && (ys(ss).delete(Gs), Cs())
+     function Yr(rr) {
+       let {
+         entry: Wr,
+         selected: or,
+         onSelect: mr
+       } = rr;
+       const xr = "codexUnidentified" === Wr.codexEntryState;
+       return (0, Fr.jsxs)(cr, {
+         icon: (0, Fr.jsx)(Tr, {
+           entry: Wr
+         }),
+         name: ur(Wr),
+         selected: or,
+         locked: xr,
+         className: gr()("CodexFolder", Mr[Wr.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L442-L445` → after: `L769-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L769-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L769-L787) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L442-L445)

```diff
-       Os(ss), "welcome" === ss && rs("welcome").forEach((ss => {
-         const ws = Zs[ss];
-         ws && gs(ws)
-       })), Cs()
+       let {
+         count: Wr
+       } = rr;
+       const or = [];
+       for (let mr = Math.min(Wr, 25); mr > 0; mr -= 5) or.push(Math.min(mr, 5));
+       return (0, Fr.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: or.map(((rr, Wr) => (0, Fr.jsx)("span", {
+           className: gr()("CodexTallyGroup", {
+             Gate: 5 === rr
+           }),
+           children: Array.from({
+             length: Math.min(rr, 4)
+           }, ((rr, Wr) => (0, Fr.jsx)("span", {
+             className: "CodexTallyMark"
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L449-L452` → after: `L791-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L791-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L791-L811) · [Before (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L449-L452)

```diff
-       Qs = {
-         name: ss,
-         stepsDone: new Set
-       }, Cs()
+       let {
+         contained: Wr,
+         total: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, nr.v)();
+       return (0, Fr.jsxs)("div", {
+         className: "CodexProgress",
+         children: [mr(`${ar}:codexProgress`, {
+           contained: String(Wr),
+           total: String(or)
+         }), (0, Fr.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, Fr.jsx)("span", {
+             style: {
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L455-L456` → after: `L814-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L814-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L814-L947) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L455-L456)

```diff
-     function Ss() {
-       (Qs || 0 !== qs.size || 0 !== ks.size) && (Qs = null, qs.clear(), ks.clear(), Cs())
+     function ir(rr) {
+       let {
+         entry: Wr,
+         fileNumber: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, nr.v)(), xr = "codexContained" === Wr.codexEntryState;
+       return (0, Fr.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, Fr.jsxs)("article", {
+           className: gr()("CodexDossier", Mr[Wr.codexEntryState]),
+           children: [(0, Fr.jsx)("span", {
+             className: "CodexFileNumber",
+             children: mr(`${ar}:codexFileNumber`, {
+               number: String(or).padStart(3, "0")
+ ... (118 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L460-L461` → after: `L951-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L951-L953) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L460-L461)

```diff
-       const Gs = ws ? ss : xs === ss ? null : xs;
-       Gs !== xs && (xs = Gs, Cs())
+       return rr.loadoutCoins >= Wr.loadoutCostCoins && Wr.loadoutCostParts.every((Wr => function(rr, Wr) {
+         return mW(rr, Wr).loadoutHeldPartAmount
+       }(rr, Wr.loadoutPartCurrency) >= Wr.loadoutPartAmount))
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L465` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L957-L961) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L465)

```diff
-       Ms.has(ss) === ws && (ws ? Ms.delete(ss) : Ms.add(ss), Cs())
+       return rr.loadoutHeldParts.find((rr => rr.loadoutHeldPartCurrency === Wr))
+     }
+ 
+     function xW(rr, Wr) {
+       return rr.loadoutSlots.find((rr => rr.loadoutSlotKind === Wr))
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L469-L470` → after: `L965-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L965-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L965-L1020) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L469-L470)

```diff
-       return ls.add(ss), () => {
-         ls.delete(ss)
+       return rr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)).length >= rr.loadoutMaxPerks
+     }
+ 
+     function ZW(rr, Wr, or) {
+       for (const xr of rr.loadoutSlots) {
+         const mr = xr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === or));
+         if (mr) return "loadoutArmour" === xr.loadoutSlotKind ? RW(rr, xr, mr, Wr) : dW(rr, xr, mr, Wr)
+       }
+       const mr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === or));
+       return mr ? function(rr, Wr, or) {
+         const mr = Wr.loadoutPerkOwned,
+           xr = Wr.loadoutPerkEquipped,
+           Vr = Wr.loadoutPerkName,
+           Zr = VW(rr);
+         if ("loadoutUnlock" === or) {
+           if (mr || !oW(rr, Wr.loadoutPerkCost)) return null;
+ ... (40 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L474` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L474)

```diff
-   42564: ss => {
+   64268: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L1-L2)

```diff
- export const id = 18;
- export const ids = [18];
+ export const id = 19;
+ export const ids = [19];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   43587: (ss, ws, Gs) => {
+   64270: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L1-L2)

```diff
- export const id = 19;
- export const ids = [19];
+ export const id = 20;
+ export const ids = [20];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   43593: (ss, ws, Gs) => {
+   64279: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1-L2)

```diff
- export const id = 20;
- export const ids = [20];
+ export const id = 21;
+ export const ids = [21];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   40631: (ss, ws, Gs) => {
+   40486: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L9-L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L9-L11)

```diff
-       m: () => ms,
-       o: () => Ps,
-       p: () => Cs,
+       n: () => pr,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22)

```diff
-     var us = Gs(37308),
-       ns = Gs(3925),
-       cs = Gs(3932),
-       Es = Gs(11239),
-       Ks = Gs(1730),
-       bs = Gs(40146),
-       os = Gs(67),
-       Zs = Gs(81),
-       Us = Gs(1481);
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27)

```diff
-       return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
-         children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37)

```diff
-       (0, Ks.k)(ns.h, (0, ns.F)());
-       const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41)

```diff
-         Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
-       }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51)

```diff
-       return ws || (ws = new bs.e, qs.set(ss, ws)), ws
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61)

```diff
-         id: `clientGameHud-${ws}`,
+         id: `clientGameHud-${Wr}`,
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69)

```diff
-       return (0, bs.i)(ks(ss))
+       return (0, Rr.h)(Nr(rr))
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80)

```diff
-     const Cs = new bs.e;
+     const pr = new Rr.d;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83)

```diff
-       const ss = (0, bs.i)(Cs);
+       const rr = (0, Rr.h)(pr);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87)

```diff
-           "--top-hud-floor": `${ss}px`
+           "--top-hud-floor": `${rr}px`
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L95-L237` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95) · [Before (L95-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95-L237)

```diff
-   37308: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
-     });
-     var us = Gs(6339),
-       ns = Gs(6342);
- 
-     function cs(ss) {
-       let {
-         children: ws,
-         showing: Gs,
-         globallyUniqueKey: cs,
-         alwaysMountChildren: Es = !1,
-         doGameplayStartStopOnShow: Ks = !0,
-         keepsMovement: bs = !1
-       } = ss;
- ... (127 more removed lines; see GitHub link above)
+   40518: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L241` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L241)

```diff
-       k: () => cs
+       i: () => Vr
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L243` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L101) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243)

```diff
-     var us = Gs(67);
+     var mr = or(68);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L254` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L112) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L254)

```diff
-       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
+       return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L263` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L121) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263)

```diff
-           Gs((ws => (null === ws || void 0 === ws ? void 0 : ws.endsAt) === ss && ws.value === us ? ws : {
+           or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L282` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282)

```diff
-   40696: (ss, ws, Gs) => {
+   40535: (rr, Wr, or) => {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L284` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L142) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L284)

```diff
-       c: () => ns
+       d: () => xr
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L311` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L169) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L311)

```diff
-   11239: (ss, ws, Gs) => {
+   11231: (rr, Wr, or) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L313-L314` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L171-L172) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L313-L314)

```diff
-       b: () => cs,
-       c: () => ns
+       c: () => Vr,
+       f: () => xr
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L331` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L189) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L331)

```diff
-   42540: (ss, ws, Gs) => {
+   64303: (rr, Wr, or) => {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L337` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L195) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L337)

```diff
-       } = Gs, Es = null !== (us = ss.text) && void 0 !== us ? us : ss, Ks = (Es.x / 100 - .5) * ns, bs = (Es.y / 100 - .5) * cs, os = ns / 2 - ws.x;
+       } = or, Zr = null !== (mr = rr.text) && void 0 !== mr ? mr : rr, dr = (Zr.x / 100 - .5) * xr, Rr = (Zr.y / 100 - .5) * Vr, gr = xr / 2 - Wr.x;
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L342` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L200) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L342)

```diff
-       const Zs = Math.min(0 === Ks ? 1 / 0 : os / Math.abs(Ks), bs > 0 ? (cs / 2 - ws.bottom) / bs : bs < 0 ? (ws.top - cs / 2) / bs : 1 / 0);
+       const Xr = Math.min(0 === dr ? 1 / 0 : gr / Math.abs(dr), Rr > 0 ? (Vr / 2 - Wr.bottom) / Rr : Rr < 0 ? (Wr.top - Vr / 2) / Rr : 1 / 0);
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L352` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L210) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L352)

```diff
-       d: () => us
+       b: () => mr
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L355` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L213) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L355)

```diff
-   43345: (ss, ws, Gs) => {
+   63976: (rr, Wr, or) => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L357` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L215) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L357)

```diff
-       c: () => ns
+       d: () => xr
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L363` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L221) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L363)

```diff
-       return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
+       return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L366` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L224) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L366)

```diff
-   43612: (ss, ws, Gs) => {
+   64295: (rr, Wr, or) => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L370-L374` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L228-L232) · [Before (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L370-L374)

```diff
-     var us = Gs(40696),
-       ns = Gs(1389),
-       cs = Gs(1436),
-       Es = Gs(42474),
-       Ks = Gs(42540);
+     var mr = or(40535),
+       xr = or(1329),
+       Vr = or(1383),
+       Zr = or(64064),
+       dr = or(64303);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L381` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L239) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L381)

```diff
-         }, this.render = null, this.SP = !1, this.ZC = () => {
+         }, this.render = null, this.wE = !1, this.Dp = () => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L386` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L244) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L386)

```diff
-         }, window.addEventListener("resize", this.ZC), null === (Gs = window.visualViewport) || void 0 === Gs || Gs.addEventListener("resize", this.ZC)
+         }, window.addEventListener("resize", this.Dp), null === (or = window.visualViewport) || void 0 === or || or.addEventListener("resize", this.Dp)
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L393` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L251) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L393)

```diff
-           null === (us = this.markers.get(ss)) || void 0 === us || us.stopObserving(), this.markers.delete(ss), ws && !this.SP ? (this.markers.set(ss, this.mount(ws)), this.refs.set(ss, Gs)) : this.refs.delete(ss)
+           null === (mr = this.markers.get(rr)) || void 0 === mr || mr.stopObserving(), this.markers.delete(rr), Wr && !this.wE ? (this.markers.set(rr, this.mount(Wr)), this.refs.set(rr, or)) : this.refs.delete(rr)
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L405` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L405)

```diff
-         cs && (cs.target ??= [0, 0, 0], cs.target[0] = ws, cs.target[1] = Gs, cs.target[2] = us, this.place(cs), this.Ew(cs, ns && Math.hypot(ws - ns[0], Gs - ns[1], us - ns[2])))
+         Vr && (Vr.target ??= [0, 0, 0], Vr.target[0] = Wr, Vr.target[1] = or, Vr.target[2] = mr, this.place(Vr), this.uo(Vr, xr && Math.hypot(Wr - xr[0], or - xr[1], mr - xr[2])))
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L413` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L271) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L413)

```diff
-         this.SP = !0, window.removeEventListener("resize", this.ZC), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.ZC);
+         this.wE = !0, window.removeEventListener("resize", this.Dp), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", this.Dp);
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L430-L431` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L288-L289) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L430-L431)

```diff
-           bs = null !== cs && void 0 !== cs ? cs : ws.projectWorldPosToScreenPos(ss.target),
-           os = (0, Ks.d)({
+           Rr = null !== Vr && void 0 !== Vr ? Vr : Wr.projectWorldPosToScreenPos(rr.target),
+           gr = (0, dr.b)({
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L436` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L294) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L436)

```diff
-         (0, Es.c)(ss.root, Math.round(100 * os.x) / 100, Math.round(100 * os.y) / 100)
+         (0, Zr.d)(rr.root, Math.round(100 * gr.x) / 100, Math.round(100 * gr.y) / 100)
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L439` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L297) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L439)

```diff
-         if (null === ws) return void(null !== ss.metres && (ss.metres = null, ss.oU.textContent = ""));
+         if (null === Wr) return void(null !== rr.metres && (rr.metres = null, rr.QS.textContent = ""));
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L441-L442` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L299-L300) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L441-L442)

```diff
-         (null === ss.metres || (0, us.c)(ws, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ws), ss.metresShownAt = Gs, ss.oU.textContent = (0, ns.z)(cs.f.get().getCurrentLanguageCode(), this.distanceKey, {
-           oU: String(ss.metres)
+         (null === rr.metres || (0, mr.d)(Wr, rr.metres, rr.metresShownAt)) && (rr.metres = Math.round(Wr), rr.metresShownAt = or, rr.QS.textContent = (0, xr.s)(Vr.h.get().getCurrentLanguageCode(), this.distanceKey, {
+           QS: String(rr.metres)
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L448` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L306) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L448)

```diff
-             oU: ss.querySelector(`.${this.classes.oU}`),
+             QS: rr.querySelector(`.${this.classes.QS}`),
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L476` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L334) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L476)

```diff
-   43597: (ss, ws, Gs) => {
+   64283: (rr, Wr, or) => {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L481-L486` → after: `L339-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L339-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L339-L344) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L481-L486)

```diff
-     var ns = Gs(67),
-       cs = Gs(3925),
-       Es = Gs(43602),
-       Ks = Gs(41027),
-       bs = Gs(40666),
-       os = Gs(2090),
+     var xr = or(68),
+       Vr = or(3976),
+       Zr = or(64287),
+       dr = or(41100),
+       Rr = or(40527),
+       gr = or(2083),
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L581` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L439) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L581)

```diff
-         for (let Es = 0; Es < 4; Es++) Gs.push((ns = Es * ws + .35, cs = (Es + 1) * ws - .35, ks(`M${Ps+(us=6+ss)*Math.cos(ns)} ${Ps+us*Math.sin(ns)} A${us} ${us} 0 0 1 ${Ps+us*Math.cos(cs)} ${Ps+us*Math.sin(cs)}`, 2)));
+         for (let Zr = 0; Zr < 4; Zr++) or.push((xr = Zr * Wr + .35, Vr = (Zr + 1) * Wr - .35, Nr(`M${Sr+(mr=6+rr)*Math.cos(xr)} ${Sr+mr*Math.sin(xr)} A${mr} ${mr} 0 0 1 ${Sr+mr*Math.cos(Vr)} ${Sr+mr*Math.sin(Vr)}`, 2)));
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L586` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L444) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L586)

```diff
-       marksman: ss => [ks(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), xs(14 - ss, Ps, 24 - ss, Ps, 1.5), xs(40 + ss, Ps, 50 + ss, Ps, 1.5), xs(14 - ss, 30, 14 - ss, 34, 1.5), xs(50 + ss, 30, 50 + ss, 34, 1.5)],
+       marksman: rr => [Nr(`M${26-rr/2} ${39+rr/2} L32 33 L${38+rr/2} ${39+rr/2}`, 2), Er(14 - rr, Sr, 24 - rr, Sr, 1.5), Er(40 + rr, Sr, 50 + rr, Sr, 1.5), Er(14 - rr, 30, 14 - rr, 34, 1.5), Er(50 + rr, 30, 50 + rr, 34, 1.5)],
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L595` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L453) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L595)

```diff
-           ]) Gs.push(ks(`M${Ps+us*ws} ${Ps+ns*(ws-5)} L${Ps+us*ws} ${Ps+ns*ws} L${Ps+us*(ws-5)} ${Ps+ns*ws}`, 2));
+           ]) or.push(Nr(`M${Sr+mr*Wr} ${Sr+xr*(Wr-5)} L${Sr+mr*Wr} ${Sr+xr*Wr} L${Sr+mr*(Wr-5)} ${Sr+xr*Wr}`, 2));
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L608-L610` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L466-L468) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L608-L610)

```diff
-       } = ss, ns = `<${ws}`;
-       for (const [cs, Es] of Object.entries(Gs)) ns += ` ${cs}="${Es}"`;
-       return void 0 === us ? `${ns}/>` : `${ns}>${us}</${ws}>`
+       } = rr, xr = `<${Wr}`;
+       for (const [Vr, Zr] of Object.entries(or)) xr += ` ${Vr}="${Zr}"`;
+       return void 0 === mr ? `${xr}/>` : `${xr}>${mr}</${Wr}>`
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L618` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L476) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L618)

```diff
-         }, this.tokens = [Zs.j.subscribe("aimingOverlay", (ss => {
+         }, this.tokens = [Xr.l.subscribe("aimingOverlay", (rr => {
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L620` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L478) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L620)

```diff
-         })), Zs.j.subscribe("mouseState", (ss => {
+         })), Xr.l.subscribe("mouseState", (rr => {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L635` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L493) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L635)

```diff
-         } = this, cs = ns.isAlive(this.localPlayerId) && null !== (Gs = null === (us = ns.Lcs(this.localPlayerId)) || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null, Es = (Ks = cs) && Us[Ks] || null;
+         } = this, Vr = xr.isAlive(this.localPlayerId) && null !== (or = null === (mr = xr.iH(this.localPlayerId)) || void 0 === mr ? void 0 : mr.name) && void 0 !== or ? or : null, Zr = (dr = Vr) && nr[dr] || null;
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L645` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L503) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L645)

```diff
-           xs = null !== bs && void 0 !== bs ? bs : 0;
+           Er = null !== Rr && void 0 !== Rr ? Rr : 0;
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L651` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L509) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L651)

```diff
-         for (const ss of this.tokens) Zs.j.unsubscribe(ss);
+         for (const rr of this.tokens) Xr.l.unsubscribe(rr);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L657-L658` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L515-L516) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L657-L658)

```diff
-           return `<svg viewBox="0 0 64 64">${ls[ss](ws).map(Cs).join("")}</svg>`
-         }(ss, ws), this.shapes = Array.from(null !== (Gs = null === (us = this.element.firstElementChild) || void 0 === us ? void 0 : us.children) && void 0 !== Gs ? Gs : [])) : ws !== this.drawnGap && (this.drawnGap = ws, function(ss, ws, Gs) {
+           return `<svg viewBox="0 0 64 64">${Dr[rr](Wr).map(pr).join("")}</svg>`
+         }(rr, Wr), this.shapes = Array.from(null !== (or = null === (mr = this.element.firstElementChild) || void 0 === mr ? void 0 : mr.children) && void 0 !== or ? or : [])) : Wr !== this.drawnGap && (this.drawnGap = Wr, function(rr, Wr, or) {
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L672` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L530) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L672)

```diff
-         const Gs = ss * Ks.i / 2;
+         const or = rr * dr.h / 2;
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L676` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L676)

```diff
-         const ws = 2 + ((0, bs.f)(ss) - 1) * this.gapPerVh;
+         const Wr = 2 + ((0, Rr.d)(rr) - 1) * this.gapPerVh;
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L683` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L541) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L683)

```diff
-     var gs = Gs(1294),
+     var Lr = or(1247),
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L685-L691` → after: `L543-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L543-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L543-L549) · [Before (L685-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L685-L691)

```diff
-       Ds = Gs(40631),
-       ys = Gs(37527),
-       Fs = Gs(1389),
-       zs = Gs(1730),
-       Os = Gs(40655),
-       Is = Gs(43605),
-       es = Gs(43345);
+       Qr = or(40486),
+       Fr = or(37595),
+       ar = or(1329),
+       Cr = or(1725),
+       Ar = or(40518),
+       fr = or(64293),
+       wr = or(63976);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L708` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L566) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L708)

```diff
-         this.wire = ss, Zs.j.bo(Bs, ss, !0)
+         this.wire = rr, Xr.l.Un(Or, rr, !0)
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L711` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L569) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L711)

```diff
-         const ws = "scoreboard" === ss[0] ? (0, es.c)(ss[5], this.scoreboard.endsAt) : 0;
+         const Wr = "scoreboard" === rr[0] ? (0, wr.d)(rr[5], this.scoreboard.endsAt) : 0;
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L715` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L573) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L715)

```diff
-         }, Zs.j.bo(Hs, this.scoreboard, !0)
+         }, Xr.l.Un(kr, this.scoreboard, !0)
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L718` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L576) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L718)

```diff
-     var hs = Gs(1481);
+     var cr = or(1425);
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L731` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L589) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L731)

```diff
-         className: rs()(ws, `Owner-${ns||"None"}`, `Leader-${Es||"None"}`, {
+         className: lr()(Wr, `Owner-${xr||"None"}`, `Leader-${Zr||"None"}`, {
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L741` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L599) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L741)

```diff
-             width: `${cs}%`
+             width: `${Vr}%`
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L753` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L611) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L753)

```diff
-         } = (0, Fs.B)();
+         } = (0, ar.v)();
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L767` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L625) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L767)

```diff
-                   className: rs()("FrontlinePointMarkerHomeTurf", `Team-${ns}`),
+                   className: lr()("FrontlinePointMarkerHomeTurf", `Team-${xr}`),
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L800-L801` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L658-L659) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L800-L801)

```diff
-       const cs = (0, zs.k)(Bs, ws.getWire()),
-         Es = (0, zs.k)(Hs, ws.getScoreboard());
+       const Vr = (0, Cr.i)(Or, Wr.getWire()),
+         Zr = (0, Cr.i)(kr, Wr.getScoreboard());
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L813` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L671) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L813)

```diff
-         }), (0, hs.jsx)(Ds.h, {
+         }), (0, cr.jsx)(Qr.d, {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L826` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L684) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L826)

```diff
-         } = (0, Fs.B)();
+         } = (0, ar.v)();
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L830` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L688) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L830)

```diff
-             className: rs()("FrontlinePlate", `Status-${us}`, `Leader-${cs||"None"}`),
+             className: lr()("FrontlinePlate", `Status-${mr}`, `Leader-${Vr||"None"}`),
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L855` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L713) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L855)

```diff
-             }), (0, hs.jsx)(as, {
+             }), (0, cr.jsx)(Hr, {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L864` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L722) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L864)

```diff
-             className: rs()("FrontlinePlate", "FrontlineAlert", `Tone-${ns}`),
+             className: lr()("FrontlinePlate", "FrontlineAlert", `Tone-${xr}`),
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L882` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L740) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L882)

```diff
-         } = (0, Fs.B)(), us = (0, ns.useRef)(null), cs = function(ss, ws) {
+         } = (0, ar.v)(), mr = (0, xr.useRef)(null), Vr = function(rr, Wr) {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L887-L888` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L745-L746) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L887-L888)

```diff
-             const Gs = document.querySelector(`.${ys.g}`),
-               ns = document.querySelector(`.${ys.i}`),
+             const or = document.querySelector(`.${Fr.q}`),
+               xr = document.querySelector(`.${Fr.r}`),
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L893` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L751) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L893)

```diff
-                   Ks = ws.getBoundingClientRect().width - 2 * (null !== (ss = null === cs || void 0 === cs ? void 0 : cs.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
+                   dr = Wr.getBoundingClientRect().width - 2 * (null !== (rr = null === Vr || void 0 === Vr ? void 0 : Vr.getBoundingClientRect().width) && void 0 !== rr ? rr : 0),
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L897` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L755) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L897)

```diff
-                   Ps = Math.min(bs - Zs, Us - bs) - ys.d - Ks / 2,
+                   Sr = Math.min(Rr - Xr, nr - Rr) - Fr.p - dr / 2,
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L899-L900` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L757-L758) · [Before (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L899-L900)

```diff
-                   qs = xs ? (window.innerWidth - Ks) / 2 - ys.d : Ps;
-                 ws.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(qs,14*Es)))}px`), us(xs)
+                   Br = Er ? (window.innerWidth - dr) / 2 - Fr.p : Sr;
+                 Wr.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Br,14*Zr)))}px`), mr(Er)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L959` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L817) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L959)

```diff
-       } = (0, Fs.B)(), Es = String(Gs).padStart(3, "0"), Ks = Es.search(/[1-9]/), bs = -1 === Ks ? Es : Es.slice(0, Ks), os = Math.min(20, Math.floor(Gs / us * 20));
+       } = (0, ar.v)(), Zr = String(or).padStart(3, "0"), dr = Zr.search(/[1-9]/), Rr = -1 === dr ? Zr : Zr.slice(0, dr), gr = Math.min(20, Math.floor(or / mr * 20));
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L961` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L819) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L961)

```diff
-         className: rs()("FrontlineTeamScore", ns, `Team-${ws}`),
+         className: lr()("FrontlineTeamScore", xr, `Team-${Wr}`),
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L973` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L831) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L973)

```diff
-           }), (0, hs.jsx)(as, {
+           }), (0, cr.jsx)(Hr, {
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L981` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L839) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L981)

```diff
-     function as(ss) {
+     function Hr(rr) {
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1002` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L860) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1002)

```diff
-       const Gs = (0, Os.k)(ws);
+       const or = (0, Ar.i)(Wr);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1020` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L878) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1020)

```diff
-     var Xs = Gs(43612);
+     var Yr = or(64295);
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1025` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L883) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1025)

```diff
-           oU: "FrontlinePointMarkerDistance"
+           QS: "FrontlinePointMarkerDistance"
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1035-L1036` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L893-L894) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1035-L1036)

```diff
-     var ds = Gs(8672),
-       is = Gs(4428);
+     var yr = or(8644),
+       ir = or(4485);
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1055` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L913) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055)

```diff
-         }, Zs.j.bo(sw, this.view, !0)
+         }, Xr.l.Un(Pr, this.view, !0)
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1058-L1059` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L916-L917) · [Before (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1058-L1059)

```diff
-     var Gw = Gs(3667);
-     const uw = (0, ns.lazy)((() => (0, is.c)(Promise.all([Gs.e(292), Gs.e(255)]).then((() => Gs(57641))), (ss => ss.FrontlineMvpLineup)))),
+     var rW = or(3732);
+     const WW = (0, xr.lazy)((() => (0, ir.b)(Promise.all([or.e(287), or.e(255)]).then((() => or(66476))), (rr => rr.FrontlineMvpLineup)))),
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1073` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L931) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1073)

```diff
-       const Gs = (0, zs.k)(sw, ws.getView()),
+       const or = (0, Cr.i)(Pr, Wr.getView()),
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1087` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L945) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1087)

```diff
-       } = (0, Fs.B)();
+       } = (0, ar.v)();
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1102` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L960) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1102)

```diff
-         className: rs()("FrontlineRoundEnd", `Result-${Es}`),
+         className: lr()("FrontlineRoundEnd", `Result-${Zr}`),
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1171-L1172` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1029-L1030) · [Before (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1171-L1172)

```diff
-       } = (0, Fs.B)(), [ns, cs, Es, Ks, bs] = ws, [os, Zs] = us(function(ss, ws) {
-         return 1 === ws && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
+       } = (0, ar.v)(), [xr, Vr, Zr, dr, Rr] = Wr, [gr, Xr] = mr(function(rr, Wr) {
+         return 1 === Wr && "damage" !== rr ? `frontlineRoundEnd:${rr}One` : `frontlineRoundEnd:${rr}`
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1178` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1036) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1178)

```diff
-         className: rs()("FrontlineMvpCard", `Place-${Gs+1}`, `Team-${cs}`),
+         className: lr()("FrontlineMvpCard", `Place-${or+1}`, `Team-${Vr}`),
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1180` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1038) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1180)

```diff
-           "--revealMs": `${nw[Gs]}ms`
+           "--revealMs": `${oW[or]}ms`
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1216` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1074) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1216)

```diff
-         null === (ss = Us) || void 0 === ss || ss.Rm(!Gs), null === (ws = Ps) || void 0 === ws || ws.Rm(!us)
+         null === (rr = nr) || void 0 === rr || rr.YF(!or), null === (Wr = Sr) || void 0 === Wr || Wr.YF(!mr)
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1220` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1078) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1220)

```diff
-           Zs = ss, Us = new ms(ss, Ks), Ps = new Es.d(ss, Ks), xs = new As(bs), Qs(), qs = (0, cs.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(Ls, {
+           Xr = rr, nr = new Kr(rr, dr), Sr = new Zr.d(rr, dr), Er = new sr(Rr), Ur(), Br = (0, Vr.P)((0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(vr, {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1235` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1093) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1235)

```diff
-           null === (Gs = Us) || void 0 === Gs || Gs.frame(ss, ws.tanHalfFovY), null === (us = Ps) || void 0 === us || us.frame(ws.cameraHeading), null === (ns = xs) || void 0 === ns || ns.frame(ws, null !== (cs = null === (Es = Zs) || void 0 === Es ? void 0 : Es.getPositionView(K … [truncated]
+           null === (or = nr) || void 0 === or || or.frame(rr, Wr.tanHalfFovY), null === (mr = Sr) || void 0 === mr || mr.frame(Wr.cameraHeading), null === (xr = Er) || void 0 === xr || xr.frame(Wr, null !== (Vr = null === (Zr = Xr) || void 0 === Zr ? void 0 : Zr.getPositionView(d … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1238` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1096) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1238)

```diff
-           "frontlineHud" === ss ? bs.Wo(ws) : "frontlineScoreboard" === ss ? bs.receiveScoreboard(ws) : "frontlineRoundEnd" === ss ? os.Wo(ws) : "frontlinePrefs" === ss && (ks = ws, Qs())
+           "frontlineHud" === rr ? Rr.Tn(Wr) : "frontlineScoreboard" === rr ? Rr.receiveScoreboard(Wr) : "frontlineRoundEnd" === rr ? gr.Tn(Wr) : "frontlinePrefs" === rr && (Nr = Wr, Ur())
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1243` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1101) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1243)

```diff
-   43605: (ss, ws, Gs) => {
+   40055: (rr, Wr, or) => {
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1245-L1528` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1103-L1104) · [Before (L1245-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1245-L1528)

```diff
-       e: () => cs
-     });
-     var us = Gs(67),
-       ns = Gs(1481);
-     const cs = (0, us.memo)((function(ss) {
-       let {
-         controller: ws
-       } = ss;
-       return (0, ns.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: ws.bindElement,
-         children: [(0, ns.jsx)("div", {
-           className: "DamageFeedbackLow",
-           children: (0, ns.jsx)("div", {
-             className: "DamageFeedbackShade"
-           })
- ... (268 more removed lines; see GitHub link above)
+       d: () => xr,
+       h: () => Vr
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1530` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1106) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1530)

```diff
-     var us = Gs(67);
+     var mr = or(68);
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1563` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1139) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1563)

```diff
-   8672: (ss, ws, Gs) => {
+   8644: (rr, Wr, or) => {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1580` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1156) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1580)

```diff
-   42474: (ss, ws, Gs) => {
+   64064: (rr, Wr, or) => {
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1582-L1583` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1158-L1159) · [Before (L1582-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1582-L1583)

```diff
-       c: () => Es,
-       e: () => cs
+       d: () => Zr,
+       h: () => Vr
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1603` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1179) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1603)

```diff
-       us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
+       mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1606` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1182) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1606)

```diff
-   41055: (ss, ws, Gs) => {
+   41124: (rr, Wr, or) => {
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1608` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1184) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1608)

```diff
-       e: () => us
+       c: () => mr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L1-L2)

```diff
- export const id = 21;
- export const ids = [21];
+ export const id = 22;
+ export const ids = [22];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4)

```diff
-   43621: (ss, ws, Gs) => {
+   64305: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63)

```diff
-             "ballState" === ss ? (bs = null !== (Gs = ws.eId) && void 0 !== Gs ? Gs : null, bs || ks()) : "frozen" === ss ? Ks = ws.frozen : "pitchInfo" === ss && (os = ws.goalZRed, Zs = ws.goalZBlue, Us = Math.abs(Zs - os) / 2)
+             "ballState" === rr ? (Rr = null !== (or = Wr.eId) && void 0 !== or ? or : null, Rr || Nr()) : "frozen" === rr ? dr = Wr.frozen : "pitchInfo" === rr && (gr = Wr.goalZRed, Xr = Wr.goalZBlue, nr = Math.abs(Xr - gr) / 2)
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65)

```diff
-           vo: ss => {
+           yn: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1-L2)

```diff
- export const id = 22;
- export const ids = [22];
+ export const id = 23;
+ export const ids = [23];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4-L23` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4-L23)

```diff
-   37308: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
-     });
-     var us = Gs(6339),
-       ns = Gs(6342);
- 
-     function cs(ss) {
-       let {
-         children: ws,
-         showing: Gs,
-         globallyUniqueKey: cs,
-         alwaysMountChildren: Es = !1,
-         doGameplayStartStopOnShow: Ks = !0,
-         keepsMovement: bs = !1
-       } = ss;
- ... (4 more removed lines; see GitHub link above)
+   37453: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L26-L30` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7-L8) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L26-L30)

```diff
-       g: () => os,
-       i: () => Zs,
-       l: () => Us,
-       p: () => Ps,
-       q: () => Cs
+       f: () => Zr,
+       j: () => Vr
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L32-L138` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L10-L24) · [Before (L32-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L32-L138)

```diff
-     var us = Gs(67),
-       ns = Gs(4504),
-       cs = Gs(4020),
-       Es = Gs(25),
-       Ks = Gs(5979);
-     const bs = 8,
-       os = "InGameHeaderContainer",
-       Zs = "TopRightElements",
-       Us = "TopRightAlerts";
- 
-     function Ps(ss) {
-       const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
-       return (0, us.useLayoutEffect)((() => {
-         if (!ss) return;
-         const ws = document.querySelector(`.${os}`),
-           Gs = document.querySelector(`.${Zs}`),
- ... (91 more removed lines; see GitHub link above)
+     var mr = or(68);
+     const xr = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(rr) {
+         var Wr;
+         return null !== (Wr = this.inFlight.get(rr)) && void 0 !== Wr ? Wr : 0
+       }
+       setInFlight(rr, Wr) {
+         this.getInFlight(rr) !== Wr && (this.inFlight.set(rr, Wr), this.notify())
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L140` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L26-L35) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L140)

```diff
-       }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
+       }
+       getLanding(rr) {
+         var Wr, or;
+         return null !== (Wr = null === (or = this.landings.get(rr)) || void 0 === or ? void 0 : or.at(-1)) && void 0 !== Wr ? Wr : null
+       }
+       hasLanding(rr, Wr) {
+         var or, mr;
+         return null !== (or = null === (mr = this.landings.get(rr)) || void 0 === mr ? void 0 : mr.includes(Wr)) && void 0 !== or && or
+       }
+       addLanding(rr, Wr) {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L142-L178` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L37-L39) · [Before (L142-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L142-L178)

```diff
-         null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
-       }), [Ks.top, Ks.belowToasts]), Ks
-     }
-   },
-   40655: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Es,
-       g: () => ns,
-       k: () => cs
-     });
-     var us = Gs(67);
- 
-     function ns(ss) {
-       return Ks(ss, bs)
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+         const mr = null !== (or = this.landings.get(rr)) && void 0 !== or ? or : [];
+         return this.landings.set(rr, [...mr, Wr]), this.notify(), () => {
+           this.landings.set(rr, this.landings.get(rr).filter((rr => rr !== Wr))), this.notify()
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L180-L181` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L41-L45) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L180-L181)

```diff
-       }), [ss, ws]), ws(ss)
-     }
+       }
+       notify() {
+         for (const rr of this.listeners) rr()
+       }
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L183-L184` → after: `L47-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L47-L54) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L183-L184)

```diff
-     function bs(ss) {
-       return (ss - performance.now()) / 1e3
+     function Vr(rr, Wr) {
+       const [or, Vr] = (0, mr.useState)((() => xr.getInFlight(rr)));
+       return (0, mr.useLayoutEffect)((() => {
+         const Wr = () => {
+           Vr(xr.getInFlight(rr))
+         };
+         return Wr(), xr.subscribe(Wr)
+       }), [rr]), Math.max(0, Wr - or)
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L187-L188` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L57-L61) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L187-L188)

```diff
-     function os(ss) {
-       return Math.max(0, Math.ceil(bs(ss)))
+     function Zr(rr, Wr) {
+       let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, mr.useLayoutEffect)((() => {
+         if (or) return xr.addLanding(rr, Wr.current)
+       }), [rr, Wr, or])
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L191` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L64) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L191)

```diff
-   40696: (ss, ws, Gs) => {
+   40535: (rr, Wr, or) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L193` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L66) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L193)

```diff
-       c: () => ns
+       d: () => xr
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L220` → after: `L93-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L93-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L93-L215) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L220)

```diff
-   42505: (ss, ws, Gs) => {
+   41175: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => xr
+     });
+     var mr = or(41183);
+     async function xr() {
+       const {
+         averageColors: rr
+       } = await or.e(10).then((() => or(37635)));
+       return new mr.c(rr)
+     }
+   },
+   64295: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Rr
+     });
+ ... (107 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L223-L228` → after: `L218-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L218-L223) · [Before (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L223-L228)

```diff
-       c: () => Es,
-       g: () => Ks,
-       k: () => os,
-       n: () => Us,
-       o: () => Ps,
-       r: () => Zs
+       d: () => Zr,
+       e: () => dr,
+       f: () => gr,
+       h: () => nr,
+       j: () => Sr,
+       m: () => Xr
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L319` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L314) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L319)

```diff
-   42461: (ss, ws, Gs) => {
+   64058: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L321-L322` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L316-L317) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L321-L322)

```diff
-       d: () => Es,
-       e: () => Ks
+       e: () => Zr,
+       f: () => dr
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L324-L326` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L319-L321) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L324-L326)

```diff
-     var us = Gs(418),
-       ns = Gs(37345),
-       cs = Gs(5624);
+     var mr = or(423),
+       xr = or(37416),
+       Vr = or(5636);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L329-L330` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L324-L325) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L329-L330)

```diff
-       const ws = (0, cs.c)(ss);
-       return (0, us.cc)(ss, void 0 === ws ? void 0 : (0, ns.displayNameOf)(ws))
+       const Wr = (0, Vr.e)(rr);
+       return (0, mr.$b)(rr, void 0 === Wr ? void 0 : (0, xr.displayNameOf)(Wr))
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L337-L341` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L332-L334) · [Before (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L337-L341)

```diff
-   42466: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs,
-       f: () => Ks,
-       j: () => Es
+   64309: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => iZ
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L343-L344` → after: `L336-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L336-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L336-L495) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L343-L344)

```diff
-     var us = Gs(1173);
-     const ns = "(max-height: 420px), (max-width: 650px)";
+     const mr = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var xr = or(68),
+       Vr = or(25),
+       Zr = or(64315),
+       dr = or(3978),
+       Rr = or(3976),
+       gr = or(64295),
+       Xr = or(4575);
+     const nr = "greenvilleBackpackView";
+     class Sr {
+       constructor(rr, Wr) {
+         this.Un = rr, this.onCentredBurst = Wr, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (144 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L347` → after: `L498-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L498-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L498-L508) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L347)

```diff
-       return (0, us.d)(ns)
+       for (const {
+           back: rr,
+           front: Wr
+         }
+         of Object.values(lr))
+         for (const or of null === Wr ? [rr] : [rr, Wr]) {
+           const rr = new Image;
+           rr.src = or, rr.decode().catch((rr => {
+             console.error("[greenville] bag art failed to load", or, rr)
+           }))
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L351` → after: `L512-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L512-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L512-L533) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L351)

```diff
-       return (0, us.g)(ns, ss)
+       let {
+         contents: Wr,
+         capacity: or
+       } = rr;
+       const mr = [...Wr].sort(((rr, Wr) => {
+         let [or] = rr, [mr] = Wr;
+         return or.localeCompare(mr)
+       }));
+       let xr = 0;
+       return (0, Lr.jsx)("div", {
+         className: "GreenvilleBackpackWindow",
+         children: mr.map((rr => {
+           let [Wr, mr] = rr;
+           const Vr = Math.min(1 - xr, mr / or),
+             Zr = (0, Lr.jsx)(fr, {
+               item: Wr,
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L354-L355` → after: `L536-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L536-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L536-L610) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L354-L355)

```diff
-     function Ks() {
-       return (0, us.f)(ns)
+     function Ar(rr) {
+       let {
+         pile: Wr
+       } = rr;
+       return (0, Lr.jsx)(Lr.Fragment, {
+         children: Wr.map(((rr, Wr) => {
+           const [or, mr, xr] = Qr[Wr];
+           return (0, Lr.jsx)("div", {
+             className: "GreenvilleBasketGood",
+             style: {
+               left: `${or}%`,
+               top: `${mr}%`,
+               rotate: `${xr}deg`
+             },
+             children: (0, Lr.jsx)(Ur.b, {
+               itemName: rr,
+ ... (59 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L366-L371` → after: `L614-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L614-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L614-L678) · [Before (L366-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L366-L371)

```diff
-       let ws = us.get(ss);
-       return ws || (ws = {
-         hidden: ss.hidden,
-         x: NaN,
-         y: NaN
-       }, us.set(ss, ws)), ws
+       let {
+         view: Wr,
+         bursting: or,
+         leaving: mr,
+         bagRef: Vr,
+         cornerBag: Zr,
+         leftFrom: dr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, hr.v)(), {
+         isTouchScreen: gr
+       } = (0, Or.s)(["isTouchScreen"]), nr = (0, xr.useRef)(null), Sr = (0, xr.useRef)(or).current;
+       return (0, xr.useLayoutEffect)((() => {
+         const rr = nr.current,
+           Wr = Sr || (0, Xr.e)() ? null : br(rr, Zr.current.getBoundingClientRect());
+ ... (49 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L374-L376` → after: `L689-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L689-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L689-L798) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L374-L376)

```diff
-     function cs(ss, ws) {
-       const Gs = ns(ss);
-       Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
+     function Mr(rr) {
+       let {
+         x: Wr,
+         y: or
+       } = rr;
+       return {
+         x: Math.min(Math.max(Wr, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(or, 32), window.innerHeight - 32)
+       }
+     }
+ 
+     function Jr(rr) {
+       let {
+         unload: Wr,
+         from: or
+       } = rr;
+ ... (94 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L380-L381` → after: `L802-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L802-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L802-L7934) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L380-L381)

```diff
-       const us = ns(ss);
-       us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
+       let {
+         x: mr,
+         y: xr
+       } = rr;
+       return `translate(${mr}px, ${xr}px) scale(${Wr}) rotate(${or}deg)`
+     }
+ 
+     function Hr(rr) {
+       let {
+         flight: Wr,
+         onLanded: or
+       } = rr;
+       const mr = (0, xr.useRef)(null);
+       return (0, xr.useEffect)((() => {
+         const {
+           from: rr,
+ ... (7117 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L1-L2)

```diff
- export const id = 23;
- export const ids = [23];
+ export const id = 24;
+ export const ids = [24];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   43677: (ss, ws, Gs) => {
+   64417: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L1-L2)

```diff
- export const id = 24;
- export const ids = [24];
+ export const id = 25;
+ export const ids = [25];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4-L5` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4-L6) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4-L5)

```diff
-   40631: (ss, ws, Gs) => {
-     Gs.d(ws, {
+   40486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L9-L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L9-L11)

```diff
-       m: () => ms,
-       o: () => Ps,
-       p: () => Cs,
+       n: () => pr,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L14-L22)

```diff
-     var us = Gs(37308),
-       ns = Gs(3925),
-       cs = Gs(3932),
-       Es = Gs(11239),
-       Ks = Gs(1730),
-       bs = Gs(40146),
-       os = Gs(67),
-       Zs = Gs(81),
-       Us = Gs(1481);
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L26-L27)

```diff
-       return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
-         children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L36-L37)

```diff
-       (0, Ks.k)(ns.h, (0, ns.F)());
-       const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L40-L41)

```diff
-         Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
-       }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L51)

```diff
-       return ws || (ws = new bs.e, qs.set(ss, ws)), ws
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L61)

```diff
-         id: `clientGameHud-${ws}`,
+         id: `clientGameHud-${Wr}`,
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L69)

```diff
-       return (0, bs.i)(ks(ss))
+       return (0, Rr.h)(Nr(rr))
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L80)

```diff
-     const Cs = new bs.e;
+     const pr = new Rr.d;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L83)

```diff
-       const ss = (0, bs.i)(Cs);
+       const rr = (0, Rr.h)(pr);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L87)

```diff
-           "--top-hud-floor": `${ss}px`
+           "--top-hud-floor": `${rr}px`
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L95-L97)

```diff
-   37308: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
+   37380: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L100)

```diff
-     var us = Gs(6339),
-       ns = Gs(6342);
+     var mr = or(6273),
+       xr = or(6278);
```
