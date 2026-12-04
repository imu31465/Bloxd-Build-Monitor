# Changed — Bundle Modifications Report (Part 058 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `58 / 144` (**439** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (511 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 477. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7584) · [Before (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7584)

```diff
-         return Math.trunc(fs.w * this.timestamp)
+         return Math.trunc(KF.x * this.timestamp)
```

#### 478. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7587) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7587)

```diff
-         return Math.trunc(fs.w * this.duration)
+         return Math.trunc(KF.x * this.duration)
```

#### 479. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7639) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7639)

```diff
-         return (Gs ? fs : fs * this.numberOfChannels) * Bs
+         return (AF ? KF : KF * this.numberOfChannels) * sF
```

#### 480. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7642` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7642) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7642)

```diff
-         if (!(0, fs.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, KF.Eb)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 481. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7663) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7663)

```diff
-         const Ks = void 0 !== Bs ? Bs : Es - Ns;
+         const kF = void 0 !== sF ? sF : oF - GF;
```

#### 482. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7669)

```diff
-         const Vs = (Ls ? Ks : Ks * qs) * ws;
+         const zF = (YF ? kF : kF * rF) * QF;
```

#### 483. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7671` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7671) · [Before (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7671)

```diff
-         const Fs = (0, fs.bd)(ss),
+         const BF = (0, KF.rd)(FF),
```

#### 484. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7674) · [Before (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7674)

```diff
-           if ((0, fs.Zb)() && qs > 2 && rs !== Xs) return void ls(this._data, Fs, Xs, rs, qs, Ys, Ns, Ks);
+           if ((0, KF.ic)() && rF > 2 && bF !== iF) return void HF(this._data, BF, iF, bF, rF, uF, GF, kF);
```

#### 485. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7696) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7696)

```diff
-             if (ds.byteLength !== xs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${xs} bytes, got ${ds.byteLength} bytes.`);
+             if (cF.byteLength !== IF) throw new TypeError(`Data plane ${FF} has invalid size. Expected exactly ${IF} bytes, got ${cF.byteLength} bytes.`);
```

#### 486. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7710) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7710)

```diff
-         else if ((0, fs.P)("f32-planar" === Xs), Ls) gs = new Uint8Array(this._data.allocationSize({
+         else if ((0, KF.O)("f32-planar" === iF), YF) RF = new Uint8Array(this._data.allocationSize({
```

#### 487. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7727)

```diff
-         const es = (0, fs.bd)(gs);
+         const pF = (0, KF.rd)(RF);
```

#### 488. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7731) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7731)

```diff
-             ss = us ? (Ys * Es + (fs + Ns)) * ps : ((fs + Ns) * qs + Ys) * ps;
+             FF = tF ? (uF * oF + (KF + GF)) * VF : ((KF + GF) * rF + uF) * VF;
```

#### 489. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7736) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7736)

```diff
-               ds = us ? (ss * Es + (fs + Ns)) * ps : ((fs + Ns) * qs + ss) * ps;
+               cF = tF ? (FF * oF + (KF + GF)) * VF : ((KF + GF) * rF + FF) * VF;
```

#### 490. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7963)

```diff
-             return (ss, ds, xs) => ss.setUint8(ds, (0, fs.Z)(Math.round(128 * xs) + 128, 0, 255));
+             return (FF, cF, IF) => FF.setUint8(cF, (0, KF.ab)(Math.round(128 * IF) + 128, 0, 255));
```

#### 491. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7966)

```diff
-             return (ss, ds, xs) => ss.setInt16(ds, (0, fs.Z)(Math.round(32768 * xs), -32768, 32767), !0);
+             return (FF, cF, IF) => FF.setInt16(cF, (0, KF.ab)(Math.round(32768 * IF), -32768, 32767), !0);
```

#### 492. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7969)

```diff
-             return (ss, ds, xs) => ss.setInt32(ds, (0, fs.Z)(Math.round(2147483648 * xs), -2147483648, 2147483647), !0);
+             return (FF, cF, IF) => FF.setInt32(cF, (0, KF.ab)(Math.round(2147483648 * IF), -2147483648, 2147483647), !0);
```

#### 493. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7976` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7976) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7976)

```diff
-       as = ss => {
+       lF = FF => {
```

#### 494. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L7999) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L7999)

```diff
-               Gs = (0, fs.bd)(Bs);
+               AF = (0, KF.rd)(sF);
```

#### 495. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8011` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8011) · [Before (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8011)

```diff
-               ws = (0, fs.bd)(Bs);
+               QF = (0, KF.rd)(sF);
```

#### 496. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8024` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8024) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8024)

```diff
-             Ys = (0, fs.bd)(Bs);
+             uF = (0, KF.rd)(sF);
```

#### 497. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8038` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8038) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8038)

```diff
-             Ys = (0, fs.bd)(Bs);
+             uF = (0, KF.rd)(sF);
```

#### 498. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8071` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8071) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8071)

```diff
-   43347: (ss, ds, xs) => {
+   43075: (FF, cF, IF) => {
```

#### 499. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8073-L8076` → after: `L8073-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8073-L8076) · [Before (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8073-L8076)

```diff
-       d: () => Ys,
-       h: () => Es,
-       l: () => Gs,
-       p: () => rs
+       c: () => uF,
+       e: () => oF,
+       g: () => AF,
+       i: () => bF
```

#### 500. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8134` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8134) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8134)

```diff
-   43358: (ss, ds, xs) => {
+   43087: (FF, cF, IF) => {
```

#### 501. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8139-L8140` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8140) · [Before (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8139-L8140)

```diff
-       i: () => Ks,
-       j: () => Ys
+       i: () => uF
```

#### 502. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8142-L8143` → after: `L8142-L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8142-L8143) · [Before (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8142-L8143)

```diff
-     var Bs = xs(43367),
-       Gs = xs(43300);
+     var sF = IF(43095),
+       AF = IF(43019);
```

#### 503. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8145) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8145)

```diff
-     class Ys extends Gs.l {
+     class uF extends AF.n {
```

#### 504. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8242) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8242)

```diff
-   43339: (ss, ds, xs) => {
+   43073: (FF, cF, IF) => {
```

#### 505. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8244) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8244)

```diff
-       d: () => fs
+       b: () => KF
```

#### 506. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8248` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8248) · [Before (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8248)

```diff
-   43351: (ss, ds, xs) => {
+   43082: (FF, cF, IF) => {
```

#### 507. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8252)

```diff
-     var fs = xs(43300);
+     var KF = IF(43019);
```

#### 508. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8259` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8259) · [Before (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8259)

```diff
-         (0, fs.P)(!this.started), this.target._start(), this.started = !0
+         (0, KF.O)(!this.started), this.target._start(), this.started = !0
```

#### 509. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8262) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8262)

```diff
-         (0, fs.P)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
+         (0, KF.O)(this.started && !this.finalized), this.maybeTrackWrites(FF), this.target._write(FF, this.pos), this.pos += FF.byteLength
```

#### 510. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8271) · [Before (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8271)

```diff
-         return (0, fs.P)(this.started && !this.finalized), this.target._flush()
+         return (0, KF.O)(this.started && !this.finalized), this.target._flush()
```

#### 511. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/261.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/261.js#L8274)

```diff
-         (0, fs.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+         (0, KF.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   44931: (ss, ds, xs) => {
+   44575: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/262.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/262.js#L8)

```diff
-     var fs = xs(38859),
+     var KF = IF(38730),
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/262.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/262.js#L12)

```diff
-       return Bs()('/*! For license information please see replayMoments.worker.267ce65b.worker.js.LICENSE.txt */\n(()=>{var ss={10:(ss,ds,xs)=>{var fs=xs(19),Bs=xs(33);ss.exports={Protocol:fs.Service,assemble:fs.assembleProtocol},Bs.copyOwnProperties(fs,ss.exports)},19:(ss,ds,xs) … [truncated]
+       return sF()('/*! For license information please see replayMoments.worker.19bcb432.worker.js.LICENSE.txt */\n(()=>{var FF={3:(FF,cF,IF)=>{var KF=IF(8),sF=IF(20);FF.exports={Protocol:KF.Service,assemble:KF.assembleProtocol},sF.copyOwnProperties(KF,FF.exports)},8:(FF,cF,IF)=>{ … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/262.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/262.js#L15)

```diff
-   38859: ss => {
+   38730: FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   56425: (ss, ds, xs) => {
+   56350: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L9-L11)

```diff
-     var fs = xs(41150),
-       Bs = xs(803),
-       Gs = xs(1437);
+     var KF = IF(40896),
+       sF = IF(810),
+       AF = IF(1407);
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L14)

```diff
-       return (0, Bs.isDiscordClient)() ? `https://${Gs.b.discordDomain}/${ss.href}` : ss.href
+       return (0, sF.isDiscordClient)() ? `https://${AF.c.discordDomain}/${FF.href}` : FF.href
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L17-L18)

```diff
-       scriptUrl: Ys(new xs.U(xs(56433))),
-       wasmBinaryUrl: Ys(new xs.U(xs(56435)))
+       scriptUrl: uF(new IF.U(IF(56358))),
+       wasmBinaryUrl: uF(new IF.U(IF(56363)))
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L20-L21)

```diff
-     var rs = xs(2827),
-       Es = xs(38859),
+     var bF = IF(2729),
+       oF = IF(38730),
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L25)

```diff
-       return qs()('(()=>{class ss extends Error{}function ds(ds,xs){const fs=ds._malloc(xs);if(0===fs)throw new ss(`Draco: the decoder\'s heap refused ${xs} bytes`);return fs}function xs(xs,fs,Bs,Gs){let Ys=null,Xs=null,rs=null;try{Ys=new xs.Decoder,Xs=new xs.DecoderBuffer,Xs.Ini … [truncated]
+       return rF()('(()=>{class FF extends Error{}function cF(cF,IF){const KF=cF._malloc(IF);if(0===KF)throw new FF(`Draco: the decoder\'s heap refused ${IF} bytes`);return KF}function IF(IF,KF,sF,AF){let uF=null,iF=null,bF=null;try{uF=new IF.Decoder,iF=new IF.DecoderBuffer,iF.Ini … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L27-L29` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L27-L29) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L27-L29)

```diff
-     var Ks = xs(117),
-       ws = xs(5758),
-       Ls = xs(970);
+     var kF = IF(120),
+       QF = IF(5685),
+       YF = IF(980);
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L50)

```diff
-       return Os ??= (0, rs.M)(ds), Os.catch((() => {
+       return SF ??= (0, bF.G)(cF), SF.catch((() => {
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L52)

```diff
-       })), es.workersStarted++, Promise.all([Os, (0, Ls.i)()]).then((ds => {
+       })), pF.workersStarted++, Promise.all([SF, (0, YF.n)()]).then((cF => {
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L57)

```diff
-             Bs.onmessage = null, Bs.onerror = null, Bs.terminate(), fs(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
+             sF.onmessage = null, sF.onerror = null, sF.terminate(), KF(new Error("Draco: the decode worker failed to start" + (FF.message ? `: ${FF.message}` : " (its script did not load)")))
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L62)

```diff
-             Bs.onmessage = null, Bs.onerror = null, "initDone" === xs.id ? ds(Bs) : (Bs.terminate(), fs(new Error(`Draco: ${"initError"===xs.id?xs.message:"the worker did not start"}`)))
+             sF.onmessage = null, sF.onerror = null, "initDone" === IF.id ? cF(sF) : (sF.terminate(), KF(new Error(`Draco: ${"initError"===IF.id?IF.message:"the worker did not start"}`)))
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L105)

```diff
-           xs.onmessage = null, xs.onerror = null, xs.terminate(), ds.reject(new Error(`Draco: the decode worker failed: ${fs.message}`)), bs(ss)
+           IF.onmessage = null, IF.onerror = null, IF.terminate(), cF.reject(new Error(`Draco: the decode worker failed: ${KF.message}`)), eF(FF)
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L116)

```diff
-         ds.reject(xs instanceof Error ? xs : new Error(String(xs))), bs(ss)
+         cF.reject(IF instanceof Error ? IF : new Error(String(IF))), eF(FF)
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L124)

```diff
-         if (Rs ??= (0, ws.h)() ? 1 : function(ss, ds) {
+         if (fF ??= (0, QF.c)() ? 1 : function(FF, cF) {
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L150-L153` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L150-L153) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L150-L153)

```diff
-     var vs = xs(40565),
-       Us = xs(40569),
-       Ts = xs(36908),
-       ys = xs(36905);
+     var xF = IF(40376),
+       aF = IF(40381),
+       qF = IF(36687),
+       PF = IF(36680);
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L163)

```diff
-       const ds = (0, ys.i)(ss.byteLength);
+       const cF = (0, PF.k)(FF.byteLength);
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L168)

```diff
-       } = (0, Ts.z)(ss), Bs = (0, ys.f)(xs, fs);
+       } = (0, qF.v)(FF), sF = (0, PF.h)(IF, KF);
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L179)

```diff
-                   Ys = null !== (Bs = Gs.byteOffset) && void 0 !== Bs ? Bs : 0;
+                   uF = null !== (sF = AF.byteOffset) && void 0 !== sF ? sF : 0;
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L210)

```diff
-             es = (null !== (Bs = ss.meshes) && void 0 !== Bs ? Bs : []).map(((ds, xs) => {
+             pF = (null !== (sF = FF.meshes) && void 0 !== sF ? sF : []).map(((cF, IF) => {
```

#### 20. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L228)

```diff
-                   for (const [fs, Bs] of Ts.f) {
+                   for (const [KF, sF] of qF.h) {
```

#### 21. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L237)

```diff
-                   for (const [ss, qs] of Ts.f) {
+                   for (const [FF, rF] of qF.h) {
```

#### 22. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L247)

```diff
-                   mode: null !== (Bs = ds.mode) && void 0 !== Bs ? Bs : 4,
+                   mode: null !== (sF = cF.mode) && void 0 !== sF ? sF : 4,
```

#### 23. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L251)

```diff
-                   material: null !== (Gs = ds.material) && void 0 !== Gs ? Gs : null,
+                   material: null !== (AF = cF.material) && void 0 !== AF ? AF : null,
```

#### 24. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L262)

```diff
-             Rs = (null !== (Gs = ss.nodes) && void 0 !== Gs ? Gs : []).map(((ss, ds) => {
+             fF = (null !== (AF = FF.nodes) && void 0 !== AF ? AF : []).map(((FF, cF) => {
```

#### 25. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L267-L268)

```diff
-                 children: null !== (xs = ss.children) && void 0 !== xs ? xs : [],
-                 mesh: null !== (fs = ss.mesh) && void 0 !== fs ? fs : null,
+                 children: null !== (IF = FF.children) && void 0 !== IF ? IF : [],
+                 mesh: null !== (KF = FF.mesh) && void 0 !== KF ? KF : null,
```

#### 26. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L278)

```diff
-             Ws = (null !== (qs = ss.materials) && void 0 !== qs ? qs : []).map(((ss, ds) => {
+             DF = (null !== (rF = FF.materials) && void 0 !== rF ? rF : []).map(((FF, cF) => {
```

#### 27. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L297)

```diff
-                 alphaMode: null !== (Bs = ss.alphaMode) && void 0 !== Bs ? Bs : "OPAQUE",
+                 alphaMode: null !== (sF = FF.alphaMode) && void 0 !== sF ? sF : "OPAQUE",
```

#### 28. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L302)

```diff
-             cs = (null !== (Ns = ss.textures) && void 0 !== Ns ? Ns : []).map(((ds, xs) => {
+             LF = (null !== (GF = FF.textures) && void 0 !== GF ? GF : []).map(((cF, IF) => {
```

#### 29. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L304)

```diff
-               const Gs = void 0 === ds.sampler ? Zs : {
+               const AF = void 0 === cF.sampler ? TF : {
```

#### 30. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L317)

```diff
-                 image: null !== (Bs = ds.source) && void 0 !== Bs ? Bs : -1
+                 image: null !== (sF = cF.source) && void 0 !== sF ? sF : -1
```

#### 31. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L320)

```diff
-             Hs = (null !== (Ks = ss.images) && void 0 !== Ks ? Ks : []).map(((ss, ds) => ({
+             CF = (null !== (kF = FF.images) && void 0 !== kF ? kF : []).map(((FF, cF) => ({
```

#### 32. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L326)

```diff
-             vs = null !== (ws = (0, Ts.y)(ss)) && void 0 !== ws ? ws : 0;
+             xF = null !== (QF = (0, qF.u)(FF)) && void 0 !== QF ? QF : 0;
```

#### 33. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L329)

```diff
-             rootNodes: null !== (Ls = null === (Vs = ss.scenes) || void 0 === Vs || null === (Fs = Vs[vs]) || void 0 === Fs ? void 0 : Fs.nodes) && void 0 !== Ls ? Ls : [],
+             rootNodes: null !== (YF = null === (zF = FF.scenes) || void 0 === zF || null === (BF = zF[xF]) || void 0 === BF ? void 0 : BF.nodes) && void 0 !== YF ? YF : [],
```

#### 34. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L338)

```diff
-         throw Gs instanceof Ts.h ? Gs : new Ts.h(`reading the GLB failed: ${Gs instanceof Error?Gs.message:String(Gs)}`)
+         throw AF instanceof qF.j ? AF : new qF.j(`reading the GLB failed: ${AF instanceof Error?AF.message:String(AF)}`)
```

#### 35. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L344)

```diff
-       if (!Bs) throw new Ts.h("not a Draco primitive");
+       if (!sF) throw new qF.j("not a Draco primitive");
```

#### 36. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L349)

```diff
-         throw new Ts.h(`Draco decoding failed: ${Es instanceof Error?Es.message:String(Es)}`)
+         throw new qF.j(`Draco decoding failed: ${oF instanceof Error?oF.message:String(oF)}`)
```

#### 37. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L356)

```diff
-       if (Gs.totalVertices !== Ys || (null !== (xs = null === (fs = Gs.indices) || void 0 === fs ? void 0 : fs.length) && void 0 !== xs ? xs : 0) !== Xs || Gs.attributes.some((ss => ss.size !== rs[ss.kind] || ss.data.length !== Ys * ss.size))) throw new Ts.h("Draco decoding gave  … [truncated]
+       if (AF.totalVertices !== uF || (null !== (IF = null === (KF = AF.indices) || void 0 === KF ? void 0 : KF.length) && void 0 !== IF ? IF : 0) !== iF || AF.attributes.some((FF => FF.size !== bF[FF.kind] || FF.data.length !== uF * FF.size))) throw new qF.j("Draco decoding gave  … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L365)

```diff
-     function as(ss, ds) {
+     function lF(FF, cF) {
```

#### 39. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L367)

```diff
-       const fs = null !== (xs = zs.get(ss)) && void 0 !== xs ? xs : ds(ss);
+       const KF = null !== (IF = yF.get(FF)) && void 0 !== IF ? IF : cF(FF);
```

#### 40. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L387-L388) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L387-L388)

```diff
-         fs = xs ? (0, Us.i)(xs, ss.count) : new Float32Array(0);
-       return (0, Us.r)(fs.length / 3, ((ss, ds) => fs[3 * ss + ds]))
+         KF = IF ? (0, aF.f)(IF, FF.count) : new Float32Array(0);
+       return (0, aF.o)(KF.length / 3, ((FF, cF) => KF[3 * FF + cF]))
```

#### 41. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L405)

```diff
-               data: as(Bs, (() => new Float32Array(Ys * Bs.count))),
+               data: lF(sF, (() => new Float32Array(uF * sF.count))),
```

#### 42. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L413)

```diff
-           const Xs = null !== (ds = Gs.byteStride) && void 0 !== ds ? ds : Ys * Ts.c[Bs.componentType];
+           const iF = null !== (cF = AF.byteStride) && void 0 !== cF ? cF : uF * qF.d[sF.componentType];
```

#### 43. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L417)

```diff
-             offset: null !== (xs = Bs.byteOffset) && void 0 !== xs ? xs : 0,
+             offset: null !== (IF = sF.byteOffset) && void 0 !== IF ? IF : 0,
```

#### 44. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L425)

```diff
-         fs = xs && as(xs, ls),
+         KF = IF && lF(IF, HF),
```

#### 45. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L427)

```diff
-       return new Us.f(ds, fs, Bs.count, ...os(Bs, ds))
+       return new aF.d(cF, KF, sF.count, ...OF(sF, cF))
```

#### 46. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L451)

```diff
-       return new Us.f(xs, ds.indices, ds.totalVertices, ...os(ss.position, xs))
+       return new aF.d(IF, cF.indices, cF.totalVertices, ...OF(FF.position, IF))
```

#### 47. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L456)

```diff
-       return ds < 0 ? ss : ss.substring(ds + 1)
+       return cF < 0 ? FF : FF.substring(cF + 1)
```

#### 48. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L465)

```diff
-       return ss.name || `node${ss.index}`
+       return FF.name || `node${FF.index}`
```

#### 49. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L489-L490)

```diff
-       const Gs = null !== (ds = ss.minFilter) && void 0 !== ds ? ds : 9987;
-       return 9729 === (null !== (xs = ss.magFilter) && void 0 !== xs ? xs : 9729) ? null !== (fs = ts[Gs]) && void 0 !== fs ? fs : 3 : null !== (Bs = hs[Gs]) && void 0 !== Bs ? Bs : 4
+       const AF = null !== (cF = FF.minFilter) && void 0 !== cF ? cF : 9987;
+       return 9729 === (null !== (IF = FF.magFilter) && void 0 !== IF ? IF : 9729) ? null !== (KF = wF[AF]) && void 0 !== KF ? KF : 3 : null !== (sF = EF[AF]) && void 0 !== sF ? sF : 4
```

#### 50. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L499)

```diff
-       return null !== (ds = sj[null !== ss && void 0 !== ss ? ss : 10497]) && void 0 !== ds ? ds : 1
+       return null !== (cF = WF[null !== FF && void 0 !== FF ? FF : 10497]) && void 0 !== cF ? cF : 1
```

#### 51. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L508)

```diff
-       const Bs = Float64Array.from(null !== (ds = ss.scale) && void 0 !== ds ? ds : [1, 1, 1]);
+       const sF = Float64Array.from(null !== (cF = FF.scale) && void 0 !== cF ? cF : [1, 1, 1]);
```

#### 52. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L510-L511)

```diff
-         translation: Float64Array.from(null !== (xs = ss.translation) && void 0 !== xs ? xs : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (fs = ss.rotation) && void 0 !== fs ? fs : [0, 0, 0, 1]),
+         translation: Float64Array.from(null !== (IF = FF.translation) && void 0 !== IF ? IF : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (KF = FF.rotation) && void 0 !== KF ? KF : [0, 0, 0, 1]),
```

#### 53. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L523)

```diff
-       return (0, vs.c)(Bs, 0, fs, 0, xs, 0, Gs), ds && (0, vs.r)(Gs, ds, 0, Gs), Gs
+       return (0, xF.b)(sF, 0, KF, 0, IF, 0, AF), cF && (0, xF.n)(AF, cF, 0, AF), AF
```

#### 54. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L531)

```diff
-             if (this.parents.has(fs)) throw new Ts.h(`/nodes/${ds}: Invalid recursive node hierarchy`);
+             if (this.parents.has(KF)) throw new qF.j(`/nodes/${cF}: Invalid recursive node hierarchy`);
```

#### 55. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L537)

```diff
-                   name: ds ? `${ns(fs)}_primitive${ss.index}` : ns(fs),
+                   name: cF ? `${jF(KF)}_primitive${FF.index}` : jF(KF),
```

#### 56. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L552)

```diff
-           return null !== (ds = this.own.get(ss)) && void 0 !== ds ? ds : []
+           return null !== (cF = this.own.get(FF)) && void 0 !== cF ? cF : []
```

#### 57. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L567)

```diff
-         return null !== (ds = this.parents.get(ss)) && void 0 !== ds ? ds : null
+         return null !== (cF = this.parents.get(FF)) && void 0 !== cF ? cF : null
```

#### 58. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L583)

```diff
-         let fs = fj(xj(ds ? Ms : {}), null);
+         let KF = Ic(cc(cF ? NF : {}), null);
```

#### 59. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L595)

```diff
-         return new Map(ds.map((ss => [ss.kind, (0, Us.i)(ss, xs)])))
+         return new Map(cF.map((FF => [FF.kind, (0, aF.f)(FF, IF)])))
```

#### 60. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L602)

```diff
-           return `data:${ss}${fs}#image${xs}`
+           return `data:${FF}${KF}#image${IF}`
```

#### 61. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L642)

```diff
-             context: `/textures/${fs}`
+             context: `/textures/${KF}`
```

#### 62. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L648)

```diff
-             coordinatesIndex: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.texCoord) && void 0 !== xs ? xs : 0,
+             coordinatesIndex: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.texCoord) && void 0 !== IF ? IF : 0,
```

#### 63. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L683)

```diff
-             return "string" !== typeof ds ? ds : ss.url.startsWith("data:") ? (0, Ts.r)(ss.url) : await (0, Ts.v)(ss.url)
+             return "string" !== typeof cF ? cF : FF.url.startsWith("data:") ? (0, qF.p)(FF.url) : await (0, qF.t)(FF.url)
```

#### 64. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L690)

```diff
-             return !xs.startsWith("file:") && fs ? xs : `${xs}${ds()}/`
+             return !IF.startsWith("file:") && KF ? IF : `${IF}${cF()}/`
```

#### 65. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L692)

```diff
-         return await Gs(rs), ds.importedMeshesFiles && (ds.loadingPluginName = "Z2", Ys && ds.importedMeshesFiles.push(Xs.url)), rs
+         return await AF(bF), cF.importedMeshesFiles && (cF.loadingPluginName = "sZ", uF && cF.importedMeshesFiles.push(iF.url)), bF
```

#### 66. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L697-L699) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L697-L699)

```diff
-     var Gj = xs(40704),
-       Yj = xs(40542),
-       Xj = xs(41131);
+     var Ac = IF(40491),
+       uc = IF(40358),
+       ic = IF(40876);
```

#### 67. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L705-L706) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L705-L706)

```diff
-         kK: rs
-       } = (0, Gj.e)();
+         vY: bF
+       } = (0, Ac.b)();
```

#### 68. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L711)

```diff
-       (0, Yj.h)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
+       (0, uc.d)(FF) || (FF.geometry && FF.geometry.useBoundingInfoFromGeometry ? FF._updateBoundingInfo() : FF.refreshBoundingInfo(!0, !0))
```

#### 69. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L715)

```diff
-         this.Dw = ss, this.decode = ds, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+         this.bB = FF, this.decode = cF, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
```

#### 70. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L723)

```diff
-         return ds || (ds = this.viewBytes(ss).then((ss => new((0, Gj.e)().qE)(this.Dw.IK(), ss, !1))), this.viewBuffers.set(ss.index, ds)), ds
+         return cF || (cF = this.viewBytes(FF).then((FF => new((0, Ac.b)().zG)(this.bB.gY(), FF, !1))), this.viewBuffers.set(FF.index, cF)), cF
```

#### 71. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L729)

```diff
-         } = ds, Bs = `${ss.index}:${xs}`;
+         } = cF, sF = `${FF.index}:${IF}`;
```

#### 72. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L733)

```diff
-           Gs = Ys ? this.viewBuffer(Ys).then((ss => this.layoutVertexBuffer(ss, ds))) : Promise.resolve(fs).then((ss => new((0, Gj.e)().VertexBuffer)(this.Dw.IK(), ss, xs, !1))), this.vertexBuffers.set(Bs, Gs)
+           AF = uF ? this.viewBuffer(uF).then((FF => this.layoutVertexBuffer(FF, cF))) : Promise.resolve(KF).then((FF => new((0, Ac.b)().VertexBuffer)(this.bB.gY(), FF, IF, !1))), this.vertexBuffers.set(sF, AF)
```

#### 73. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L746-L747` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L746-L747) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L746-L747)

```diff
-         const rs = this.Dw.IK();
-         return new((0, Gj.e)().VertexBuffer)(rs, ss, xs, !1, void 0, Bs, void 0, fs, Gs, Ys, Xs, !0, void 0, !0)
+         const bF = this.bB.gY();
+         return new((0, Ac.b)().VertexBuffer)(bF, FF, IF, !1, void 0, sF, void 0, KF, AF, uF, iF, !0, void 0, !0)
```

#### 74. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L750)

```diff
-         const fs = (0, Yj.h)(xs),
+         const KF = (0, uc.d)(IF),
```

#### 75. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L763)

```diff
-               throw new Ts.h(`${ss}: ${rs instanceof Error?rs.message:String(rs)}`)
+               throw new qF.j(`${FF}: ${bF instanceof Error?bF.message:String(bF)}`)
```

#### 76. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L768)

```diff
-               Xs = new((0, Gj.e)().MirroredGeometry)(xs.name, this.Dw);
+               iF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB);
```

#### 77. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L777)

```diff
-         const rs = new((0, Gj.e)().MirroredGeometry)(xs.name, this.Dw),
+         const bF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB),
```

#### 78. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L797-L803` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L797-L803) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L797-L803)

```diff
-     var Nj, Kj = xs(40472),
-       wj = xs(40271),
-       Lj = xs(41142),
-       Vj = xs(40380),
-       Fj = xs(40455),
-       ij = xs(2807),
-       Oj = xs(40422);
+     var Gc, kc = IF(40294),
+       Qc = IF(40068),
+       Yc = IF(40889),
+       zc = IF(40173),
+       Bc = IF(40261),
+       Jc = IF(2707),
+       Sc = IF(40225);
```

#### 79. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L808)

```diff
-         fs = xs.Z2 = xs.Z2 || {};
+         KF = IF.sZ = IF.sZ || {};
```

#### 80. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L815)

```diff
-         (xs.Z2 = xs.Z2 || {}).extras = ds
+         (IF.sZ = IF.sZ || {}).extras = cF
```

#### 81. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L820)

```diff
-       ds.position = ss.translation ? wj.kK.FromArray(ss.translation) : wj.kK.Zero(), ds.rotationQuaternion = ss.rotation ? wj.Quaternion.FromArray(ss.rotation) : wj.Quaternion.Identity(), ds.yE = ss.scale ? wj.kK.FromArray(ss.scale) : wj.kK.One()
+       cF.position = FF.translation ? Qc.vY.FromArray(FF.translation) : Qc.vY.Zero(), cF.rotationQuaternion = FF.rotation ? Qc.Quaternion.FromArray(FF.rotation) : Qc.Quaternion.Identity(), cF.HG = FF.scale ? Qc.vY.FromArray(FF.scale) : Qc.vY.One()
```

#### 82. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L824-L826` → after: `L824-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L824-L826) · [Before (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L824-L826)

```diff
-         if (this.Dw = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, ds) {
-           const ds = ss.IK(),
-             xs = ss.f_.add((() => {
+         if (this.bB = FF, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, cF) {
+           const cF = FF.gY(),
+             IF = FF.Iw.add((() => {
```

#### 83. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L829)

```diff
-             fs = ds.mK.add((() => {
+             KF = cF.EY.add((() => {
```

#### 84. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L833)

```diff
-             ss.f_.remove(xs), ds.mK.remove(fs)
+             FF.Iw.remove(IF), cF.EY.remove(KF)
```

#### 85. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L843-L847` → after: `L843-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L843-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L843-L847) · [Before (L843-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L843-L847)

```diff
-           for (const ss of this.meshes) this.Dw.SGs(ss);
-           for (const ss of this.materials) this.Dw.addMaterial(ss);
-           for (const ss of this.geometries) this.Dw.addGeometry(ss);
-           for (const ss of this.transformNodes) this.Dw.addTransformNode(ss);
-           for (const ss of this.textures) this.Dw.addTexture(ss)
+           for (const FF of this.meshes) this.bB.tuF(FF);
+           for (const FF of this.materials) this.bB.addMaterial(FF);
+           for (const FF of this.geometries) this.bB.addGeometry(FF);
+           for (const FF of this.transformNodes) this.bB.addTransformNode(FF);
+           for (const FF of this.textures) this.bB.addTexture(FF)
```

#### 86. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L861)

```diff
-         this.asset = ss, this.Dw = ds, this.tree = xs, this.geometryData = Bs, this.materials = Gs, this.lite = Ys, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = fs ? xs : null
+         this.asset = FF, this.bB = cF, this.tree = IF, this.geometryData = sF, this.materials = AF, this.lite = uF, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = KF ? IF : null
```

#### 87. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L865)

```diff
-         const ds = this.Dw;
+         const cF = this.bB;
```

#### 88. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L875)

```diff
-         return this.create((() => this.lite ? ds ? (0, Lj.f)(this.lite, ss) : (0, Lj.u)(this.lite, ss) : ds ? new((0, Gj.e)().Mesh)(ss, this.Dw) : new((0, Gj.e)().TransformNode)(ss, this.Dw)))
+         return this.create((() => this.lite ? cF ? (0, Yc.f)(this.lite, FF) : (0, Yc.s)(this.lite, FF) : cF ? new((0, Ac.b)().Mesh)(FF, this.bB) : new((0, Ac.b)().TransformNode)(FF, this.bB)))
```

#### 89. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L880)

```diff
-         const ds = this.lite ? null : this.Dw,
+         const cF = this.lite ? null : this.bB,
```

#### 90. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L894)

```diff
-         Bs && (Bs.dW(!0), Gs.meshes.push(Bs), Gs.rootNodes.push(Bs));
+         sF && (sF.pR(!0), AF.meshes.push(sF), AF.rootNodes.push(sF));
```

#### 91. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L898)

```diff
-           for (const ds of null !== (Ys = this.nodePrimitives.get(Xs.index)) && void 0 !== Ys ? Ys : []) {
+           for (const cF of null !== (uF = this.nodePrimitives.get(iF.index)) && void 0 !== uF ? uF : []) {
```

#### 92. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L908)

```diff
-         this.root = ss, ss.dW(!1), this.Dw.useRightHandedSystem || gj(Ms, ss)
+         this.root = FF, FF.pR(!1), this.bB.useRightHandedSystem || Rc(NF, FF)
```

#### 93. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L918)

```diff
-         const xs = `/nodes/${ss.index}`,
+         const IF = `/nodes/${FF.index}`,
```

#### 94. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L921)

```diff
-             if (pj(Bs, xs), gj(ss, Bs), ss.hasCamera && !this.Dw.useRightHandedSystem) {
+             if (Vc(sF, IF), Rc(FF, sF), FF.hasCamera && !this.bB.useRightHandedSystem) {
```

#### 95. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L923)

```diff
-                 yE: ss
+                 HG: FF
```

#### 96. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L939)

```diff
-           fs.push(this.loadMesh(`/meshes/${ds.index}`, ss, ds, Bs))
+           KF.push(this.loadMesh(`/meshes/${cF.index}`, FF, cF, sF))
```

#### 97. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L942)

```diff
-           for (const xs of null !== (ds = this.nodePrimitives.get(ss.index)) && void 0 !== ds ? ds : []) {
+           for (const IF of null !== (cF = this.nodePrimitives.get(FF.index)) && void 0 !== cF ? cF : []) {
```

#### 98. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L954)

```diff
-           Bs.push(this.loadPrimitive(`${ss}/primitives/${fs.index}`, Gs, fs, (ss => {
+           sF.push(this.loadPrimitive(`${FF}/primitives/${KF.index}`, AF, KF, (FF => {
```

#### 99. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L962)

```diff
-           for (const ds of xs.primitives) Bs.push(this.loadPrimitive(`${ss}/primitives/${ds.index}`, `${Gs}_primitive${ds.index}`, ds, (ss => {
+           for (const cF of IF.primitives) sF.push(this.loadPrimitive(`${FF}/primitives/${cF.index}`, `${AF}_primitive${cF.index}`, cF, (FF => {
```

#### 100. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L972-L973` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L972-L973) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L972-L973)

```diff
-         if (Gs.sideOrientation = this.Dw.useRightHandedSystem ? Vj.b.CounterClockWiseSideOrientation : Vj.b.ClockWiseSideOrientation, Bs.push(this.geometryData.load(ss, xs, Gs).then((ss => {
-             if ((0, Yj.h)(Gs)) {
+         if (AF.sideOrientation = this.bB.useRightHandedSystem ? zc.e.CounterClockWiseSideOrientation : zc.e.ClockWiseSideOrientation, sF.push(this.geometryData.load(FF, IF, AF).then((FF => {
+             if ((0, uc.d)(AF)) {
```

#### 101. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L976)

```diff
-               Gs.replaceModel(fs, Int32Array.of(0, null !== (ds = null === (xs = fs.indexData) || void 0 === xs ? void 0 : xs.length) && void 0 !== ds ? ds : fs.vertexCount, 0, fs.vertexCount))
+               AF.replaceModel(KF, Int32Array.of(0, null !== (cF = null === (IF = KF.indexData) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : KF.vertexCount, 0, KF.vertexCount))
```

#### 102. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L979)

```diff
-           const ss = 0 === xs.mode ? Vj.b.PointListDrawMode : Vj.b.TriangleFillMode,
+           const FF = 0 === IF.mode ? zc.e.PointListDrawMode : zc.e.TriangleFillMode,
```

#### 103. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L989)

```diff
-         const Bs = `${null!==(fs=null===ss||void 0===ss?void 0:ss.index)&&void 0!==fs?fs:"default"}:${ds}`;
+         const sF = `${null!==(KF=null===FF||void 0===FF?void 0:FF.index)&&void 0!==KF?KF:"default"}:${cF}`;
```

#### 104. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L994)

```diff
-         const xs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
+         const IF = FF ? FF.name || `material${FF.index}` : "__GLTFLoader._default",
```

#### 105. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1003) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1003)

```diff
-             Dw: this.Dw,
+             bB: this.bB,
```

#### 106. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1014)

```diff
-           const ds = `/materials/${ss.index}`,
+           const cF = `/materials/${FF.index}`,
```

#### 107. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1019)

```diff
-             Bs._parentContainer = this.container, Bs.name = `${xs} (Base Color)`, pj(Bs, `${ds}${ss.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(Bs), Xs = (0, Fj.n)(fs)
+             sF._parentContainer = this.container, sF.name = `${IF} (Base Color)`, Vc(sF, `${cF}${FF.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(sF), iF = (0, Bc.C)(KF)
```

#### 108. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1031)

```diff
-       Kj.d.dracoDecodes = es.decodes, Kj.d.dracoWorkersStarted = es.workersStarted, Kj.d.dracoMostWorkers = es.mostWorkers
+       kc.f.dracoDecodes = pF.decodes, kc.f.dracoWorkersStarted = pF.workersStarted, kc.f.dracoMostWorkers = pF.mostWorkers
```

#### 109. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1038-L1039)

```diff
-           const Es = null === (Xs = (0, ij.e)()) || void 0 === Xs ? void 0 : Xs.CE,
-             qs = null !== Es && void 0 !== Es && Es.Ew && ds === Es.x_() ? Es : null,
+           const oF = null === (iF = (0, Jc.h)()) || void 0 === iF ? void 0 : iF.UG,
+             rF = null !== oF && void 0 !== oF && oF.tz && cF === oF.vN() ? oF : null,
```

#### 110. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1041)

```diff
-           return await Bj(ss, ds, xs, Bs, fs.d, (ss => (rs = new ej(ds, Ns), new Rj(ss, ds, rs, Ns, new qj(ds, Bs), Ys, qs).load())), !Gs), rs
+           return await sc(FF, cF, IF, sF, KF.c, (FF => (bF = new pc(cF, GF), new fc(FF, cF, bF, GF, new rc(cF, sF), uF, rF).load())), !AF), bF
```

#### 111. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1049)

```diff
-         return await Bj(ss, ds, xs, Hs, fs.d, (ss => Bs(ss, new qj(ds, Hs))))
+         return await sc(FF, cF, IF, CF, KF.c, (FF => sF(FF, new rc(cF, CF))))
```

#### 112. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1059)

```diff
-   38859: ss => {
+   38730: FF => {
```

#### 113. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1083)

```diff
-   56435: (ss, ds, xs) => {
+   56363: (FF, cF, IF) => {
```

#### 114. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/263.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/263.js#L1086)

```diff
-   56433: (ss, ds, xs) => {
+   56358: (FF, cF, IF) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   56439: (ss, ds, xs) => {
+   56366: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/264.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/264.js#L8)

```diff
-     var fs = xs(38859),
+     var KF = IF(38730),
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/264.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/264.js#L12)

```diff
-       return Bs()('/*! For license information please see d74n7s.procGen.worker.3c06f95b.worker.js.LICENSE.txt */\n(()=>{var ss={61:ss=>{const ds="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,xs=()=>ds.now(),fs=ss=>ss===1/0||(ss= … [truncated]
+       return sF()('/*! For license information please see tjvbl.procGen.worker.e9f35e39.worker.js.LICENSE.txt */\n(()=>{var FF={58:FF=>{const cF="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,IF=()=>cF.now(),KF=FF=>FF===1/0||(FF=> … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/264.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/264.js#L15)

```diff
-   38859: ss => {
+   38730: FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   56447: (ss, ds, xs) => {
+   56373: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/265.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/265.js#L8)

```diff
-     var fs = xs(38859),
+     var KF = IF(38730),
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/265.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/265.js#L12)

```diff
-       return Bs()('(()=>{var ss={22:(ss,ds,xs)=>{ss.exports=xs.p+"static/media/bloxd_wasm_bg.81d942ebdfac8b35a314.wasm"},24:(ss,ds,xs)=>{ss.exports=xs.p+"static/media/bloxd_wasm_textures_bg.ceb8fa4cb04e45989d40.wasm"},13:(ss,ds,xs)=>{ss.exports=xs.p+"static/media/zstdDecodeWorker … [truncated]
+       return sF()('(()=>{var FF={22:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/bloxd_wasm_bg.e5fd1217d1a537f70ec7.wasm"},30:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/bloxd_wasm_textures_bg.c720cb5d3b0f2e2d6d65.wasm"},13:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/265.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/265.js#L15)

```diff
-   38859: ss => {
+   38730: FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (157 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   38959: (ss, ds, xs) => {
+   38813: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L15-L16)

```diff
-       b: () => Bs,
-       f: () => fs
+       e: () => sF,
+       g: () => KF
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L19)

```diff
-   39207: (ss, ds, xs) => {
+   39062: (FF, cF, IF) => {
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L21)

```diff
-       d: () => Xs
+       b: () => iF
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L35)

```diff
-   39203: (ss, ds, xs) => {
+   39059: (FF, cF, IF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L38-L39` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L38-L40) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L38-L39)

```diff
-       g: () => Ys,
-       i: () => Bs,
+       e: () => uF,
+       h: () => sF,
+       k: () => AF,
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L41-L44` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L42-L44) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L41-L44)

```diff
-       m: () => qs,
-       q: () => Es,
-       r: () => rs,
-       s: () => Xs
+       p: () => oF,
+       s: () => bF,
+       w: () => iF
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L46-L47)

```diff
-     xs(4497);
-     xs(39207);
+     IF(4439);
+     IF(39062);
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L65)

```diff
-   39193: (ss, ds, xs) => {
+   39051: (FF, cF, IF) => {
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L67` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L67-L68) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L67)

```diff
-       e: () => gs,
+       d: () => RF,
+       g: () => BF,
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L69-L70` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L70-L72) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L69-L70)

```diff
-       l: () => hs,
-       o: () => vs,
+       m: () => xF,
+       n: () => jF,
+       p: () => PF,
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L72-L74` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L74-L75) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L72-L74)

```diff
-       t: () => ys,
-       w: () => Zs,
-       x: () => us,
+       u: () => tF,
+       y: () => SF,
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L76-L78` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L77) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L76-L78)

```diff
-       A: () => ps,
-       B: () => Hs,
-       E: () => Qs,
+       C: () => CF,
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L80-L83` → after: `L79-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L79-L83) · [Before (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L80-L83)

```diff
-       I: () => ls,
-       M: () => ts,
-       P: () => Cs,
-       S: () => zs
+       J: () => MF,
+       K: () => HF,
+       O: () => wF,
+       R: () => dF,
+       T: () => yF
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L85-L87` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L85-L87) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L85-L87)

```diff
-     var fs = xs(6603),
-       Bs = xs(39200),
-       Gs = (xs(39203), xs(8));
+     var KF = IF(6506),
+       sF = IF(39055),
+       AF = (IF(39059), IF(13));
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L90)

```diff
-         this.memory = ss, this.access = ds, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Gs.h(0), this.f32 = new Gs.d(0), this.u8 = new Gs.c(0), this.dataView = new Gs.g(new ArrayBuffer(0)), this.refresh()
+         this.memory = FF, this.access = cF, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new AF.j(0), this.f32 = new AF.h(0), this.u8 = new AF.d(0), this.dataView = new AF.i(new ArrayBuffer(0)), this.refresh()
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L93)

```diff
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Gs.E)(this.memory()), this.u32 = new Gs.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Gs.d(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Gs.c(this.buffer,  … [truncated]
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, AF.K)(this.memory()), this.u32 = new AF.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new AF.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new AF.d(this.buffer,  … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L96)

```diff
-         (0, Gs.E)(this.memory()) !== this.buffer && this.refresh()
+         (0, AF.K)(this.memory()) !== this.buffer && this.refresh()
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L108)

```diff
-         return xs <= this.capacity || xs <= fs.Sc && 0 !== this.access.reserve(xs) && (this.refresh(), xs <= this.capacity)
+         return IF <= this.capacity || IF <= KF.yc && 0 !== this.access.reserve(IF) && (this.refresh(), IF <= this.capacity)
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L112)

```diff
-         ds > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = ds > 0 ? ds : 0
+         cF > 0 && FF > 0 && (this.ensureViews(), this.u8.copyWithin(0, FF, this.cursor)), this.cursor = cF > 0 ? cF : 0
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L115)

```diff
-         if (!this.room(fs.vb)) return !1;
+         if (!this.room(KF.ub)) return !1;
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L117)

```diff
-         return this.u32[Ys] = 65535 & ss | (65535 & ds) << 16, this.f32[Ys + 1] = xs, this.f32[Ys + 2] = Bs, this.u32[Ys + 3] = Gs >>> 0, this.cursor += fs.vb, !0
+         return this.u32[uF] = 65535 & FF | (65535 & cF) << 16, this.f32[uF + 1] = IF, this.f32[uF + 2] = sF, this.u32[uF + 3] = AF >>> 0, this.cursor += KF.ub, !0
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L121)

```diff
-           Bs = fs.vb + (0, fs.Fe)(xs);
+           sF = KF.ub + (0, KF.oe)(IF);
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L125-L126)

```diff
-         this.u32[Ys] = fs.wb.Options, this.u32[Ys + 1] = xs, this.u32[Ys + 2] = 0, this.u32[Ys + 3] = ss >>> 0;
-         const Xs = Gs + fs.vb;
+         this.u32[uF] = KF.vb.Options, this.u32[uF + 1] = IF, this.u32[uF + 2] = 0, this.u32[uF + 3] = FF >>> 0;
+         const iF = AF + KF.ub;
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L131-L132)

```diff
-           rs = fs._d + (0, fs.Fe)(Xs);
-         if (Xs > fs.Wd) return this.dropped++, !1;
+           bF = KF.Gd + (0, KF.oe)(iF);
+         if (iF > KF.Cd) return this.dropped++, !1;
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L137)

```diff
-         const Ns = Es + fs._d;
+         const GF = oF + KF.Gd;
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L144)

```diff
-         return this.writeNet(fs.cc.Frame, ss, ds)
+         return this.writeNet(KF.Yb.Frame, FF, cF)
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L148)

```diff
-         return this.writeNet(fs.cc.Open, ss, rs(ds))
+         return this.writeNet(KF.Yb.Open, FF, bF(cF))
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L152)

```diff
-         return this.writeNet(fs.cc.Close, ss, rs(ds))
+         return this.writeNet(KF.Yb.Close, FF, bF(cF))
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L156-L157)

```diff
-           Gs = fs._b + (0, fs.Fe)(Bs);
-         if (Bs > fs.Xb) return this.dropped++, !1;
+           AF = KF.Xb + (0, KF.oe)(sF);
+         if (sF > KF.Tb) return this.dropped++, !1;
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L160-L161)

```diff
-         this.u32[Ys >>> 2] = Bs, this.u32[1 + (Ys >>> 2)] = (0, fs.ze)(ss, ds);
-         const Xs = Ys + fs._b;
+         this.u32[uF >>> 2] = sF, this.u32[1 + (uF >>> 2)] = (0, KF.ke)(FF, cF);
+         const iF = uF + KF.Xb;
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L165)

```diff
-         const Bs = fs.u + (0, fs.Fe)(xs);
+         const sF = KF.r + (0, KF.oe)(IF);
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L169)

```diff
-         const Ys = Gs + fs.u;
+         const uF = AF + KF.r;
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L173)

```diff
-         return this.fits(fs.u + (0, fs.Fe)(ss), 0)
+         return this.fits(KF.r + (0, KF.oe)(FF), 0)
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L176)

```diff
-         const fs = this.WE(ss, ds, xs.byteLength);
+         const KF = this.TG(FF, cF, IF.byteLength);
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L183)

```diff
-     const Xs = new Gs.c(0);
+     const iF = new AF.d(0);
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L187-L188)

```diff
-       const ds = new Gs.c(fs.Yb);
-       for (let xs = 0; xs < fs.Yb; xs++) ds[xs] = ss >>> 8 * xs & 255;
+       const cF = new AF.d(KF.Wb);
+       for (let IF = 0; IF < KF.Wb; IF++) cF[IF] = FF >>> 8 * IF & 255;
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L194-L196) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L194-L196)

```diff
-           ptr: () => ss.pq(),
-           capacity: () => ss.VYs(),
-           reserve: ds => ss.oYs(ds)
+           ptr: () => FF.Lk(),
+           capacity: () => FF.riF(),
+           reserve: cF => FF.TiF(cF)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L198-L200` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L198-L200) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L198-L200)

```diff
-           ptr: () => ss.bYs(),
-           capacity: () => ss.SYs(),
-           reserve: ds => ss.mYs(ds)
+           ptr: () => FF.tiF(),
+           capacity: () => FF.ViF(),
+           reserve: cF => FF.diF(cF)
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L202-L204` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L202-L204) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L202-L204)

```diff
-           ptr: () => ss.LXs(),
-           capacity: () => ss.wXs(),
-           reserve: ds => ss.IYs(ds)
+           ptr: () => FF.obF(),
+           capacity: () => FF.bbF(),
+           reserve: cF => FF.XiF(cF)
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L206-L208) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L206-L208)

```diff
-           ptr: () => ss.DGs(),
-           capacity: () => ss.tGs(),
-           reserve: ds => ss.hGs(ds)
+           ptr: () => FF.ZuF(),
+           capacity: () => FF.muF(),
+           reserve: cF => FF.nuF(cF)
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L215-L219` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L215-L219) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L215-L219)

```diff
-     var qs = xs(4671),
-       Ns = xs(38875),
-       Ks = xs(3825),
-       ws = xs(6595),
-       Ls = xs(39215);
+     var rF = IF(4615),
+       GF = IF(38748),
+       kF = IF(3740),
+       QF = IF(6499),
+       YF = IF(39067);
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L242)

```diff
-         if ((0, fs.se)(xs)) try {
+         if ((0, KF.be)(IF)) try {
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L266)

```diff
-     const as = new Set([is, Os, Ss, Zs]);
+     const lF = new Set([JF, SF, MF, TF]);
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L269)

```diff
-       return Ts.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, Bs.l)(ss.error) : !as.has(ss.site) && ss.error instanceof Error
+       return qF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, sF.i)(FF.error) : !lF.has(FF.site) && FF.error instanceof Error
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L289)

```diff
-       } = ss, Ys = Gs ? (0, fs.ne)(Gs.lastError) : "noFrame", Xs = `CORE-${xs===is?Ys:xs}`, rs = null === Bs || void 0 === Bs ? "" : ` ${(0,Ns.k)(Bs)}`, Es = {
+       } = FF, uF = AF ? (0, KF.Yd)(AF.lastError) : "noFrame", iF = `CORE-${IF===JF?uF:IF}`, bF = null === sF || void 0 === sF ? "" : ` ${(0,GF.n)(sF)}`, oF = {
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L296)

```diff
-         message: `core ${xs}, last error ${Ys};${rs}`,
+         message: `core ${IF}, last error ${uF};${bF}`,
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L323)

```diff
-           return this.core.KYs(ss)
+           return this.core.iiF(FF)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L329)

```diff
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return fs.Sb.Refused;
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return KF.Lb.Refused;
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L331)

```diff
-           return this.core.EV(ss, this.rings.input.cursor)
+           return this.core.GJ(FF, this.rings.input.cursor)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L333)

```diff
-           return this.crash(Fs, ds), fs.Sb.Refused
+           return this.crash(BF, cF), KF.Lb.Refused
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L337)

```diff
-         if (this.stopped || this.drawsHeld || void 0 === this.core.RYs) return Vs;
+         if (this.stopped || this.drawsHeld || void 0 === this.core.SiF) return zF;
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L339)

```diff
-           return this.core.RYs(ss)
+           return this.core.SiF(FF)
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L358)

```diff
-         let Ks = fs.O.Fatal;
+         let kF = KF.N.Fatal;
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L365-L366` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L365-L366) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L365-L366)

```diff
-           const ds = (Ns ? fs.bb.Draws : 0) | (Gs ? fs.bb.NetAll : 0) | (Rs ? fs.bb.StopForSends : 0);
-           Ks = (0, Ls.c)((() => {
+           const cF = (GF ? KF.hb.Draws : 0) | (AF ? KF.hb.NetAll : 0) | (fF ? KF.hb.StopForSends : 0);
+           kF = (0, YF.i)((() => {
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L368)

```diff
-             for (; xs === fs.Ad && Rs;) {
+             for (; IF === KF.dd && fF;) {
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L370-L371)

```diff
-               if (gs ??= null === (Bs = this.gameHost) || void 0 === Bs ? void 0 : Bs.takeFault(), void 0 === gs && !this.takeSends(Rs)) return fs.O.Fatal;
-               xs = this.core.iV()
+               if (RF ??= null === (sF = this.gameHost) || void 0 === sF ? void 0 : sF.takeFault(), void 0 === RF && !this.takeSends(fF)) return KF.N.Fatal;
+               IF = this.core.tJ()
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L384)

```diff
-           Hs = cs && !this.stopped && Ks === fs.O.Fatal && 0 === this.core.QN(),
+           CF = LF && !this.stopped && kF === KF.N.Fatal && 0 === this.core.WQ(),
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L387-L389` → after: `L387-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L387-L389) · [Before (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L387-L389)

```diff
-             ...null !== (Ts = this.lastHeader) && void 0 !== Ts ? Ts : (0, fs.Je)(new Uint32Array(fs.jb)),
-             status: fs.O.Fatal,
-             lastError: fs.M.CoreBusy,
+             ...null !== (qF = this.lastHeader) && void 0 !== qF ? qF : (0, KF.re)(new Uint32Array(KF.nb)),
+             status: KF.N.Fatal,
+             lastError: KF.L.CoreBusy,
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L391)

```diff
-           } : null === vs ? null : (0, fs.Je)(vs);
+           } : null === xF ? null : (0, KF.re)(xF);
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L394-L396` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L394-L396) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L394-L396)

```diff
-         const ys = null !== Us && Ks !== fs.O.Fatal,
-           Zs = ys && null !== vs ? vs[fs.nb.NetInKept] : 0,
-           Cs = ys && Zs <= qs && Zs % 4 === 0 ? Zs : null;
+         const PF = null !== aF && kF !== KF.N.Fatal,
+           TF = PF && null !== xF ? xF[KF.ob.NetInKept] : 0,
+           dF = PF && TF <= rF && TF % 4 === 0 ? TF : null;
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L398-L400)

```diff
-         null !== Us && null !== Cs && Ks === fs.O.Errors && (null === (As = (zs = this.handlers).onErrors) || void 0 === As || As.call(zs, Us));
-         const as = null === Cs ? ms : this.readEvents(qs);
-         if (Xs.consume(qs - (null !== Cs && void 0 !== Cs ? Cs : 0)), this.netKept = null !== Cs && void 0 !== Cs ? Cs : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== es) return this.crash(Fs, void 0 === gs || gs instanceof Bs.c ? es.error : gs), !1;
+         null !== aF && null !== dF && kF === KF.N.Errors && (null === (XF = (yF = this.handlers).onErrors) || void 0 === XF || XF.call(yF, aF));
+         const lF = null === dF ? UF : this.readEvents(rF);
+         if (iF.consume(rF - (null !== dF && void 0 !== dF ? dF : 0)), this.netKept = null !== dF && void 0 !== dF ? dF : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== pF) return this.crash(BF, void 0 === RF || RF instanceof sF.c ? pF.error : RF), !1;
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L403-L405` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L403-L405) · [Before (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L403-L405)

```diff
-         const ls = this.headerView()[fs.nb.FrameDraw];
-         if (this.lastFrameKind = (0, ws.h)(Ns, ls), Ks === fs.O.Fatal) return this.crash(is, null), !1;
-         if (null === Cs) return this.crash(us, `the core kept ${Zs} of ${qs} net-in bytes`), !1;
+         const HF = this.headerView()[KF.ob.FrameDraw];
+         if (this.lastFrameKind = (0, QF.c)(GF, HF), kF === KF.N.Fatal) return this.crash(JF, null), !1;
+         if (null === dF) return this.crash(tF, `the core kept ${TF} of ${rF} net-in bytes`), !1;
```

#### 64. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L410)

```diff
-           ss.ptr = ds[fs.nb.EventsPtr], ss.len = ds[fs.nb.EventsLen], ss.net = as, ss.kind = this.lastFrameKind;
+           FF.ptr = cF[KF.ob.EventsPtr], FF.len = cF[KF.ob.EventsLen], FF.net = lF, FF.kind = this.lastFrameKind;
```

#### 65. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L418)

```diff
-         for (const fs of as) {
+         for (const KF of lF) {
```

#### 66. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L460)

```diff
-           ds && ss.writeRecord(fs.wb.UiPrefs, 0, ds.nametagCutDistance, 0, (0, fs.Le)(ds)) && (this.unsentUiPrefs = null);
+           cF && FF.writeRecord(KF.vb.UiPrefs, 0, cF.nametagCutDistance, 0, (0, KF.ve)(cF)) && (this.unsentUiPrefs = null);
```

#### 67. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L462)

```diff
-           xs && ss.writeRecord(fs.wb.EnvPrefs, (0, fs.re)(xs), xs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           IF && FF.writeRecord(KF.vb.EnvPrefs, (0, KF.Zd)(IF), IF.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
```

#### 68. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L464)

```diff
-           Bs && ss.writeRecord(fs.wb.Sensitivity, 0, Bs.mouse, Bs.touch, (0, Ks.i)(Bs.fovPercent)) && (this.unsentLookPrefs = null);
+           sF && FF.writeRecord(KF.vb.Sensitivity, 0, sF.mouse, sF.touch, (0, kF.m)(sF.fovPercent)) && (this.unsentLookPrefs = null);
```

#### 69. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L502)

```diff
-         return !this.isStopped && (ds.byteLength > fs.jc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+         return !this.isStopped && (cF.byteLength > KF._b.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
```

#### 70. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L508)

```diff
-         return this.callCore("setChunkCap", null, (ds => ds.DYs(ss)))
+         return this.callCore("setChunkCap", null, (cF => cF.ZiF(FF)))
```

#### 71. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L511)

```diff
-         const ds = this.callCore("shedMemory", null, (ds => ds.XXs(ss)));
+         const cF = this.callCore("shedMemory", null, (cF => cF.IbF(FF)));
```

#### 72. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L516)

```diff
-           ss.yYs()
+           FF.LiF()
```

#### 73. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L520)

```diff
-         const ss = this.callCore("addDistanceInUse", null, (ss => ss.mGs()));
+         const FF = this.callCore("addDistanceInUse", null, (FF => FF.XuF()));
```

#### 74. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L524)

```diff
-         return this.callCore("setChunkAddDistance", !1, (xs => xs.hYs(ss, ds)))
+         return this.callCore("setChunkAddDistance", !1, (IF => IF.niF(FF, cF)))
```

#### 75. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L527)

```diff
-         return this.callCore("setGameHost", !1, (ds => (ds.NYs(ss), this.gameHost = ss, !0)))
+         return this.callCore("setGameHost", !1, (cF => (cF.uiF(FF), this.gameHost = FF, !0)))
```

#### 76. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L530)

```diff
-         return this.callCore("setAntiCheatProbes", !1, (ds => ds.MYs(ss)))
+         return this.callCore("setAntiCheatProbes", !1, (cF => cF.hiF(FF)))
```

#### 77. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L534)

```diff
-           ds.nYs(ss)
+           cF.UiF(FF)
```

#### 78. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L539)

```diff
-           ds.xXs(ss)
+           cF.EiF(FF)
```

#### 79. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L544)

```diff
-           xs.NV(ss, ds)
+           IF.QJ(FF, cF)
```

#### 80. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L548)

```diff
-         return this.callCore(Is, [], (ds => ds.KV(ss)))
+         return this.callCore(hF, [], (cF => cF.YJ(FF)))
```

#### 81. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L551)

```diff
-         return this.callCore("setTextureLayers", !1, (ds => ds.YXs(ss)))
+         return this.callCore("setTextureLayers", !1, (cF => cF.cbF(FF)))
```

#### 82. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L559)

```diff
-         return this.callCore("setBlockColours", !1, (ss => ss.XGs(ds, xs, fs)))
+         return this.callCore("setBlockColours", !1, (FF => FF.KuF(cF, IF, KF)))
```

#### 83. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L562)

```diff
-         return this.callCore(Qs, [], (ss => ss.KXs()))
+         return this.callCore(mF, [], (FF => FF.ibF()))
```

#### 84. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L565)

```diff
-         return this.callCore(Qs, !1, (Bs => Bs.GXs(ss, xs, ds, fs)))
+         return this.callCore(mF, !1, (sF => sF.FbF(FF, IF, cF, KF)))
```

#### 85. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L570)

```diff
-           return null !== (Xs = null === (rs = Ys.JXs) || void 0 === rs ? void 0 : rs.call(Ys, ss, ds, xs, fs, Bs, Gs)) && void 0 !== Xs && Xs
+           return null !== (iF = null === (bF = uF.WiF) || void 0 === bF ? void 0 : bF.call(uF, FF, cF, IF, KF, sF, AF)) && void 0 !== iF && iF
```

#### 86. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L574)

```diff
-         ds !== ns.Joined && (0, qs.d)(this.webGpu) || this.callCore(Ps, void 0, (xs => {
+         cF !== jF.Joined && (0, rF.h)(this.webGpu) || this.callCore(ZF, void 0, (IF => {
```

#### 87. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L576)

```diff
-           null === (fs = xs.EYs) || void 0 === fs || fs.call(xs, ss, ds)
+           null === (KF = IF.siF) || void 0 === KF || KF.call(IF, FF, cF)
```

#### 88. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L582)

```diff
-           return null !== (ds = null === (xs = ss.qYs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
+           return null !== (cF = null === (IF = FF.AiF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
```

#### 89. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L588)

```diff
-           return null !== (ds = null === (xs = ss.rXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
+           return null !== (cF = null === (IF = FF.KbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
```

#### 90. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L594)

```diff
-           null === (Ys = Gs.BXs) || void 0 === Ys || Ys.call(Gs, ss, ds, xs, fs, Bs)
+           null === (uF = AF.viF) || void 0 === uF || uF.call(AF, FF, cF, IF, KF, sF)
```

#### 91. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L600)

```diff
-           return null !== (ds = null === (xs = ss.qXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : []
+           return null !== (cF = null === (IF = FF.AbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : []
```

#### 92. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L606)

```diff
-           return null !== (ds = null === (xs = ss.EXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
+           return null !== (cF = null === (IF = FF.sbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
```

#### 93. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L620-L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L620-L621) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L620-L621)

```diff
-           xs = ds[fs.nb.EventsPtr],
-           Bs = ds[fs.nb.EventsLen];
+           IF = cF[KF.ob.EventsPtr],
+           sF = cF[KF.ob.EventsLen];
```

#### 94. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L625)

```diff
-         if (xs % 4 !== 0 || xs + Bs > Ys.byteLength) return this.crash(os, `events of ${Bs} bytes at ${xs} outside ${Ys.byteLength} bytes of memory`), ms;
+         if (IF % 4 !== 0 || IF + sF > uF.byteLength) return this.crash(OF, `events of ${sF} bytes at ${IF} outside ${uF.byteLength} bytes of memory`), UF;
```

#### 95. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L631)

```diff
-           const ss = qs + fs.V,
+           const FF = rF + KF.$,
```

#### 96. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L634)

```diff
-           if (ds < 0 || rs > Bs - ss) return this.crash(os, `event record at ${qs} overruns its ${Bs} bytes`), ms;
+           if (cF < 0 || bF > sF - FF) return this.crash(OF, `event record at ${rF} overruns its ${sF} bytes`), UF;
```

#### 97. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L637-L640` → after: `L637-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L637-L640) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L637-L640)

```diff
-           if (cs === fs.W.RawMessage) {
-             const ss = rs >= fs.Uc.BYTES ? 65535 & Hs(1) : -1,
-               ds = ss === fs.Uc.STRING_TYPE,
-               xs = rs === (ds ? fs.Uc.STRING_TYPE_BYTES : fs.Uc.BYTES) ? Es(Hs(2), Hs(3)) : null,
+           if (LF === KF.ab.RawMessage) {
+             const FF = bF >= KF.Ac.BYTES ? 65535 & CF(1) : -1,
+               cF = FF === KF.Ac.STRING_TYPE,
+               IF = bF === (cF ? KF.Ac.STRING_TYPE_BYTES : KF.Ac.BYTES) ? oF(CF(2), CF(3)) : null,
```

#### 98. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L642)

```diff
-             if (!xs || ds && !Bs) return this.crash(os, `RawMessage at ${qs} of ${rs} bytes names bytes outside net-in`), ms;
+             if (!IF || cF && !sF) return this.crash(OF, `RawMessage at ${rF} of ${bF} bytes names bytes outside net-in`), UF;
```

#### 99. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L646)

```diff
-               XX: ss,
+               FG: FF,
```

#### 100. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L651)

```diff
-           } else if (cs === fs.W.CoreErrors) {
+           } else if (LF === KF.ab.CoreErrors) {
```

#### 101. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L654)

```diff
-             if (ss < 0 || ss > fs.K.PAIRS_MAX || rs !== 4 * (fs.K.FIXED_WORDS + fs.K.PAIR_WORDS * ss)) return this.crash(os, `CoreErrors at ${qs} of ${rs} bytes`), ms;
+             if (FF < 0 || FF > KF.I.PAIRS_MAX || bF !== 4 * (KF.I.FIXED_WORDS + KF.I.PAIR_WORDS * FF)) return this.crash(OF, `CoreErrors at ${rF} of ${bF} bytes`), UF;
```

#### 102. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L661)

```diff
-           } else if (cs === fs.W.RenderReload) {
+           } else if (LF === KF.ab.RenderReload) {
```

#### 103. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L663)

```diff
-             if (rs !== fs.hd.BYTES) return this.crash(os, `RenderReload at ${qs} of ${rs} bytes`), ms;
+             if (bF !== KF.Ic.BYTES) return this.crash(OF, `RenderReload at ${rF} of ${bF} bytes`), UF;
```

#### 104. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L665)

```diff
-           } else if (cs === fs.W.JoinPreloadEnded) {
+           } else if (LF === KF.ab.JoinPreloadEnded) {
```

#### 105. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L667)

```diff
-             if (rs !== fs.Eb.BYTES) return this.crash(os, `JoinPreloadEnded at ${qs} of ${rs} bytes`), ms;
+             if (bF !== KF.zb.BYTES) return this.crash(OF, `JoinPreloadEnded at ${rF} of ${bF} bytes`), UF;
```

#### 106. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L669-L673` → after: `L669-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L669-L673) · [Before (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L669-L673)

```diff
-               chunks: Hs(fs.Eb.CHUNKS),
-               bytes: Hs(fs.Eb.BYTES_HELD),
-               asked: Hs(fs.Eb.ASKED),
-               replaced: Hs(fs.Eb.REPLACED),
-               dropped: Hs(fs.Eb.DROPPED)
+               chunks: CF(KF.zb.CHUNKS),
+               bytes: CF(KF.zb.BYTES_HELD),
+               asked: CF(KF.zb.ASKED),
+               replaced: CF(KF.zb.REPLACED),
+               dropped: CF(KF.zb.DROPPED)
```

#### 107. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L675)

```diff
-           } else if (cs === fs.W.Images) {
+           } else if (LF === KF.ab.Images) {
```

#### 108. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L678)

```diff
-           } else if (cs === fs.W.ModelRequests)
+           } else if (LF === KF.ab.ModelRequests)
```

#### 109. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L682)

```diff
-             } else if (cs === fs.W.ModelTaken) {
+             } else if (LF === KF.ab.ModelTaken) {
```

#### 110. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L684)

```diff
-               if (rs < 4) return this.crash(os, `ModelTaken at ${qs} of ${rs} bytes`), ms;
+               if (bF < 4) return this.crash(OF, `ModelTaken at ${rF} of ${bF} bytes`), UF;
```

#### 111. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L688)

```diff
-             } else if (cs === fs.W.TerrainTexturesWanted) {
+             } else if (LF === KF.ab.TerrainTexturesWanted) {
```

#### 112. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L690)

```diff
-             if (0 !== rs) return this.crash(os, `TerrainTexturesWanted at ${qs} of ${rs} bytes`), ms;
+             if (0 !== bF) return this.crash(OF, `TerrainTexturesWanted at ${rF} of ${bF} bytes`), UF;
```

#### 113. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L692)

```diff
-           } else if (cs === fs.W.KeepAliveDue) {
+           } else if (LF === KF.ab.KeepAliveDue) {
```

#### 114. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L694)

```diff
-             if (rs > fs.Hb) return this.crash(os, `KeepAliveDue at ${qs} of ${rs} bytes`), ms;
+             if (bF > KF.Ab) return this.crash(OF, `KeepAliveDue at ${rF} of ${bF} bytes`), UF;
```

#### 115. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L696-L697` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L696-L697) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L696-L697)

```diff
-           } else if (cs === fs.W.ConnectionState) {
-             if (rs !== fs.y) return this.crash(os, `ConnectionState at ${qs} of ${rs} bytes`), ms;
+           } else if (LF === KF.ab.ConnectionState) {
+             if (bF !== KF.v) return this.crash(OF, `ConnectionState at ${rF} of ${bF} bytes`), UF;
```

#### 116. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L704-L705` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L704-L705) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L704-L705)

```diff
-           } else if (cs === fs.W.EnvLighting || cs === fs.W.SkyImages) {
-             if (rs !== (cs === fs.W.EnvLighting ? fs.U : fs.Ed)) return this.crash(os, `event ${cs} at ${qs} of ${rs} bytes`), ms;
+           } else if (LF === KF.ab.EnvLighting || LF === KF.ab.SkyImages) {
+             if (bF !== (LF === KF.ab.EnvLighting ? KF.X : KF.jd)) return this.crash(OF, `event ${LF} at ${rF} of ${bF} bytes`), UF;
```

#### 117. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L710-L711)

```diff
-           } else if (cs === fs.W.ReconnectGrace) {
-             if (rs !== fs.yc) return this.crash(os, `ReconnectGrace at ${qs} of ${rs} bytes`), ms;
+           } else if (LF === KF.ab.ReconnectGrace) {
+             if (bF !== KF.hc) return this.crash(OF, `ReconnectGrace at ${rF} of ${bF} bytes`), UF;
```

#### 118. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L716-L717)

```diff
-               sessionBased: 0 !== (ss & fs.Yc.SessionBased),
-               replayOffer: 0 !== (ss & fs.Yc.ReplayOffer)
+               sessionBased: 0 !== (FF & KF.Cc.SessionBased),
+               replayOffer: 0 !== (FF & KF.Cc.ReplayOffer)
```

#### 119. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L720)

```diff
-           qs = ss + (0, fs.Fe)(rs)
+           rF = FF + (0, KF.oe)(bF)
```

#### 120. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L736-L738` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L736-L738) · [Before (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L736-L738)

```diff
-         this.forEachOut(es, "net-out", fs.nb.NetOutPtr, fs.nb.NetOutLen, fs._b, 0, ((ds, xs, Bs, Gs) => {
-           const Ys = (0, fs.ve)(xs);
-           Ys === fs.cc.Frame ? ss((0, fs.ue)(xs), Bs) : this.crash(es, `net-out record at ${Gs} is kind ${Ys}, not a frame`)
+         this.forEachOut(pF, "net-out", KF.ob.NetOutPtr, KF.ob.NetOutLen, KF.Xb, 0, ((cF, IF, sF, AF) => {
+           const uF = (0, KF.ge)(IF);
+           uF === KF.Yb.Frame ? FF((0, KF.ce)(IF), sF) : this.crash(pF, `net-out record at ${AF} is kind ${uF}, not a frame`)
```

#### 121. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L742)

```diff
-         this.forEachOut(Rs, "worker-out", fs.nb.WorkerOutPtr, fs.nb.WorkerOutLen, fs.Td, 4, ((ds, xs, Bs, Gs) => {
+         this.forEachOut(fF, "worker-out", KF.ob.WorkerOutPtr, KF.ob.WorkerOutLen, KF.yd, 4, ((cF, IF, sF, AF) => {
```

#### 122. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L744)

```diff
-             Xs = Ys === fs.ge.Init ? this.initOf(Bs, Gs) : Bs;
+             iF = uF === KF.Rd.Init ? this.initOf(sF, AF) : sF;
```

#### 123. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L750-L751)

```diff
-         if (ss.byteLength !== fs.rb) return this.crash(Rs, `worker-out Init record at ${ds} is ${ss.byteLength} bytes, not a view`), null;
-         const Bs = new DataView(ss.buffer, ss.byteOffset, fs.rb),
+         if (FF.byteLength !== KF.pb) return this.crash(fF, `worker-out Init record at ${cF} is ${FF.byteLength} bytes, not a view`), null;
+         const sF = new DataView(FF.buffer, FF.byteOffset, KF.pb),
```

#### 124. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L754)

```diff
-         return Gs + Ys > xs.byteLength ? (this.crash(Rs, `worker-out Init record at ${ds} names ${Ys} bytes at ${Gs} outside ${xs.byteLength} bytes of memory`), null) : new Uint8Array(xs, Gs, Ys)
+         return AF + uF > IF.byteLength ? (this.crash(fF, `worker-out Init record at ${cF} names ${uF} bytes at ${AF} outside ${IF.byteLength} bytes of memory`), null) : new Uint8Array(IF, AF, uF)
```

#### 125. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L763)

```diff
-         if (Es % 4 !== 0 || Es + qs > Ns.byteLength) return void this.crash(ss, `${ds} of ${qs} bytes at ${Es} outside ${Ns.byteLength} bytes of memory`);
+         if (oF % 4 !== 0 || oF + rF > GF.byteLength) return void this.crash(FF, `${cF} of ${rF} bytes at ${oF} outside ${GF.byteLength} bytes of memory`);
```

#### 126. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L769)

```diff
-           if (Bs < 0 || Bs > qs - xs) return void this.crash(ss, `${ds} record at ${ws} overruns its ${qs} bytes`);
+           if (sF < 0 || sF > rF - IF) return void this.crash(FF, `${cF} record at ${QF} overruns its ${rF} bytes`);
```

#### 127. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L771)

```diff
-           ws = xs + (0, fs.Fe)(Bs)
+           QF = IF + (0, KF.oe)(sF)
```

#### 128. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L777-L778` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L777-L778) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L777-L778)

```diff
-           xs = ds[fs.nb.EventsPtr],
-           Bs = ds[fs.nb.EventsLen];
+           IF = cF[KF.ob.EventsPtr],
+           sF = cF[KF.ob.EventsLen];
```

#### 129. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L781)

```diff
-         if (xs % 4 !== 0 || xs + Bs > Gs.byteLength) return void this.crash(os, `events of ${Bs} bytes at ${xs} outside ${Gs.byteLength} bytes of memory`);
+         if (IF % 4 !== 0 || IF + sF > AF.byteLength) return void this.crash(OF, `events of ${sF} bytes at ${IF} outside ${AF.byteLength} bytes of memory`);
```

#### 130. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L785)

```diff
-           const ds = Xs + fs.V,
+           const cF = iF + KF.$,
```

#### 131. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L788-L789)

```diff
-           if (xs < 0 || Gs > Bs - ds) return void this.crash(os, `event record at ${Xs} overruns its ${Bs} bytes`);
-           ss(65535 & xs, Ys, ds, Gs), Xs = ds + (0, fs.Fe)(Gs)
+           if (IF < 0 || AF > sF - cF) return void this.crash(OF, `event record at ${iF} overruns its ${sF} bytes`);
+           FF(65535 & IF, uF, cF, AF), iF = cF + (0, KF.oe)(AF)
```

#### 132. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L810)

```diff
-         return null !== ds && (ss.chunksReceived = ds[fs.Ob.ChunksReceived], ss.chunksCancelled = this.headerView()[fs.nb.ChunksCancelled], ss.chunksStored = ds[fs.Ob.ChunksStored], ss.jobsSent = ds[fs.Ob.JobsSent], ss.jobsDone = ds[fs.Ob.JobsDone], ss.jobsInFlight = ds[fs.Ob.Job … [truncated]
+         return null !== cF && (FF.chunksReceived = cF[KF.Kb.ChunksReceived], FF.chunksCancelled = this.headerView()[KF.ob.ChunksCancelled], FF.chunksStored = cF[KF.Kb.ChunksStored], FF.jobsSent = cF[KF.Kb.JobsSent], FF.jobsDone = cF[KF.Kb.JobsDone], FF.jobsInFlight = cF[KF.Kb.Job … [truncated]
```

#### 133. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L814)

```diff
-         const xs = null !== (ss = null === (ds = this.loadCountWords()) || void 0 === ds ? void 0 : ds[fs.Ob.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
+         const IF = null !== (FF = null === (cF = this.loadCountWords()) || void 0 === cF ? void 0 : cF[KF.Kb.ViewQueuedPrograms]) && void 0 !== FF ? FF : 0;
```

#### 134. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L819)

```diff
-         return null === xs ? null : [xs[fs.Ob.FirstViewLinkMs], xs[fs.Ob.FirstViewTerrainMs], xs[fs.Ob.FirstViewHeldMs], xs[fs.Ob.FirstViewOtherMs], xs[fs.Ob.FirstViewGaps], xs[fs.Ob.FirstViewGapMs], ss, ds]
+         return null === IF ? null : [IF[KF.Kb.FirstViewLinkMs], IF[KF.Kb.FirstViewTerrainMs], IF[KF.Kb.FirstViewHeldMs], IF[KF.Kb.FirstViewOtherMs], IF[KF.Kb.FirstViewGaps], IF[KF.Kb.FirstViewGapMs], FF, cF]
```

#### 135. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L823)

```diff
-         const ss = this.core.qV();
+         const FF = this.core.kJ();
```

#### 136. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L826)

```diff
-         return ds !== this.loadCountsBuffer && (this.loadCountsBuffer = ds, this.loadCounts = new Uint32Array(ds, ss, fs.Jb)), this.loadCounts
+         return cF !== this.loadCountsBuffer && (this.loadCountsBuffer = cF, this.loadCounts = new Uint32Array(cF, FF, KF.Bb)), this.loadCounts
```

#### 137. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L830)

```diff
-         return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.QN(), fs.jb)), this.header
+         return FF !== this.headerBuffer && (this.headerBuffer = FF, this.header = new Uint32Array(FF, this.core.WQ(), KF.nb)), this.header
```

#### 138. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L834)

```diff
-   39215: (ss, ds, xs) => {
+   39067: (FF, cF, IF) => {
```

#### 139. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L836-L837) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L836-L837)

```diff
-       b: () => Ys,
-       c: () => Gs
+       e: () => uF,
+       i: () => AF
```

#### 140. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L839)

```diff
-     var fs = xs(6460);
+     var KF = IF(6362);
```

#### 141. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L855-L856)

```diff
-       if (null === ss) return (0, fs.g)();
-       const ds = (0, fs.g)(!ss.scanned);
+       if (null === FF) return (0, KF.d)();
+       const cF = (0, KF.d)(!FF.scanned);
```

#### 142. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L860)

```diff
-   39303: (ss, ds, xs) => {
+   39171: (FF, cF, IF) => {
```

#### 143. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L870)

```diff
-   39070: (ss, ds, xs) => {
+   38917: (FF, cF, IF) => {
```

#### 144. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L872)

```diff
-       return xs(39076)
+       return IF(38920)
```

#### 145. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L876)

```diff
-       return xs(39078)
+       return IF(38928)
```

#### 146. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L884-L885` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L884-L885) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L884-L885)

```diff
-       f: () => fs,
-       h: () => Bs
+       c: () => KF,
+       g: () => sF
```

#### 147. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L888)

```diff
-   38875: (ss, ds, xs) => {
+   38748: (FF, cF, IF) => {
```

#### 148. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L893` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L892-L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L893)

```diff
-       k: () => Ns
+       k: () => uF,
+       n: () => GF
```

#### 149. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L895-L896` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L895-L896) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L895-L896)

```diff
-     var fs = xs(38865),
-       Bs = xs(8);
+     var KF = IF(38735),
+       sF = IF(13);
```

#### 150. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L908-L912` → after: `L908-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L908-L912) · [Before (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L908-L912)

```diff
-         Xs = (ss instanceof Error && null !== (Bs = ss.stack) && void 0 !== Bs ? Bs : "").split("\n").filter((ss => Gs.test(ss))).slice(0, 8).map((ss => ss.trim())),
-         rs = null === ds ? "wasm memory unknown" : `wasm memory ${Math.round(ds/2**20)} MB`,
-         Es = null === xs.panic ? "" : `, panic: ${(0,fs.j)(xs.panic)}`,
-         qs = `${Ys}: ${ss instanceof Error?ss.message:String(ss)}`;
-       return `${(0,fs.n)(xs.kind,xs.refusedBytes)} ${qs} (${rs})${Es}${Xs.length>0?` | ${Xs.join(" < ")}`:""}`
+         iF = (FF instanceof Error && null !== (sF = FF.stack) && void 0 !== sF ? sF : "").split("\n").filter((FF => AF.test(FF))).slice(0, 8).map((FF => FF.trim())),
+         bF = null === cF ? "wasm memory unknown" : `wasm memory ${Math.round(cF/2**20)} MB`,
+         oF = null === IF.panic ? "" : `, panic: ${(0,KF.l)(IF.panic)}`,
+         rF = `${uF}: ${FF instanceof Error?FF.message:String(FF)}`;
+       return `${(0,KF.n)(IF.kind,IF.refusedBytes)} ${rF} (${bF})${oF}${iF.length>0?` | ${iF.join(" < ")}`:""}`
```

#### 151. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L924)

```diff
-         arrayBufferDetached: (0, Bs.W)(null === (ds = (0, Bs.L)(xs, "detached")) || void 0 === ds ? void 0 : ds.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         arrayBufferDetached: (0, sF.X)(null === (cF = (0, sF.P)(IF, "detached")) || void 0 === cF ? void 0 : cF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 152. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L937)

```diff
-         return null !== (xs = null === (fs = JSON.stringify(ss)) || void 0 === fs ? void 0 : fs.slice(0, qs)) && void 0 !== xs ? xs : ds
+         return null !== (IF = null === (KF = JSON.stringify(FF)) || void 0 === KF ? void 0 : KF.slice(0, rF)) && void 0 !== IF ? IF : cF
```

#### 153. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L943)

```diff
-   39076: (ss, ds, xs) => {
+   38920: (FF, cF, IF) => {
```

#### 154. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L946)

```diff
-   39078: (ss, ds, xs) => {
+   38928: (FF, cF, IF) => {
```

#### 155. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L949)

```diff
-   38865: (ss, ds, xs) => {
+   38735: (FF, cF, IF) => {
```

#### 156. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L952-L954` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L952-L954) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L952-L954)

```diff
-       i: () => Gs,
-       j: () => rs,
-       k: () => Ys,
+       h: () => AF,
+       l: () => bF,
+       m: () => uF,
```

#### 157. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/266.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/266.js#L960)

```diff
-       return Gs(ss, ds) ? `trap=alloc_failed ${ds} bytes` : `trap=${ss}`
+       return AF(FF, cF) ? `trap=alloc_failed ${cF} bytes` : `trap=${FF}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   38923: (ss, ds, xs) => {
+   38784: (FF, cF, IF) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   44582: (ss, ds, xs) => {
+   44227: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L6-L7)

```diff
-       d: () => Ys,
-       e: () => Gs
+       e: () => uF,
+       i: () => AF
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L9-L10)

```diff
-     var fs = xs(2732),
-       Bs = xs(755);
+     var KF = IF(2639),
+       sF = IF(759);
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L13)

```diff
-       return null !== ss.gameSource && (0, fs.k)(ds, ss.gameSource)
+       return null !== FF.gameSource && (0, KF.m)(cF, FF.gameSource)
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L18)

```diff
-       const xs = (0, Bs.l)(ds) ? (0, Bs.n)(ds) : null;
+       const IF = (0, sF.l)(cF) ? (0, sF.q)(cF) : null;
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L22)

```diff
-   44562: (ss, ds, xs) => {
+   44208: (FF, cF, IF) => {
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L24)

```diff
-       c: () => Xs
+       b: () => iF
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L26-L28` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L26-L28) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L26-L28)

```diff
-     var fs = xs(726),
-       Bs = xs(44571),
-       Gs = xs(39286);
+     var KF = IF(730),
+       sF = IF(44213),
+       AF = IF(39157);
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L30-L36` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L30-L36) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L30-L36)

```diff
-       const ds = await (0, Bs.h)({
-         Helmet: xs(41200),
-         Chestplate: xs(41208),
-         Gauntlets: xs(41226),
-         Leggings: xs(41211),
-         Boots: xs(41220)
-       } [fs.d[ss]]);
+       const cF = await (0, sF.k)({
+         Helmet: IF(40943),
+         Chestplate: IF(40951),
+         Gauntlets: IF(40966),
+         Leggings: IF(40958),
+         Boots: IF(40963)
+       } [KF.e[FF]]);
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L38)

```diff
-         return (0, Gs.p)(ds)
+         return (0, AF.u)(cF)
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L46)

```diff
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.p;
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.q;
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L50-L51)

```diff
-         for (let ss = 0; ss < fs.d.length; ss++) this.part(ss).catch((ds => {
-           console.warn(`The grayscale armour ${fs.d[ss]} image didn't decode ahead of use`, ds)
+         for (let FF = 0; FF < KF.e.length; FF++) this.part(FF).catch((cF => {
+           console.warn(`The grayscale armour ${KF.e[FF]} image didn't decode ahead of use`, cF)
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L73)

```diff
-           throw new Bs.e("decode", `grayscale armour ${fs.d[ss]}`, {
+           throw new sF.d("decode", `grayscale armour ${KF.e[FF]}`, {
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L87)

```diff
-           throw this.decoded.delete(ss), ds instanceof Bs.e ? ds : new Bs.e("decode", `grayscale armour ${fs.d[ss]}`, {
+           throw this.decoded.delete(FF), cF instanceof sF.d ? cF : new sF.d("decode", `grayscale armour ${KF.e[FF]}`, {
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L95)

```diff
-   44555: (ss, ds, xs) => {
+   44206: (FF, cF, IF) => {
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L98-L101` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L98-L101) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L98-L101)

```diff
-       e: () => Fs,
-       h: () => qs,
-       j: () => Ns,
-       k: () => Vs
+       f: () => BF,
+       i: () => rF,
+       k: () => GF,
+       n: () => zF
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L103-L105` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L103-L105) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L103-L105)

```diff
-     var fs = xs(39277),
-       Bs = xs(44562),
-       Gs = xs(44571);
+     var KF = IF(39142),
+       sF = IF(44208),
+       AF = IF(44213);
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L130)

```diff
-       const ds = (0, fs.t)();
+       const cF = (0, KF.o)();
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L136)

```diff
-         armourAtlasUrl: async () => (await xs.e(259).then((() => xs(36915)))).armourAtlasUrl,
+         armourAtlasUrl: async () => (await IF.e(259).then((() => IF(36690)))).armourAtlasUrl,
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L142)

```diff
-         particleItemUrl: async ss => (Bs ??= xs.e(49).then((() => xs(57563))).catch((ss => {
+         particleItemUrl: async FF => (sF ??= IF.e(49).then((() => IF(57490))).catch((FF => {
```

#### 21. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L151-L153` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L151-L153) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L151-L153)

```diff
-         this.sources = ss, this.onFailure = ds, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, Gs.r)(this, ss)
-         }, this.fetchFile = null !== (Xs = Es.fetchFile) && void 0 !== Xs ? Xs : ss => (0, fs.m)(ss), this.greyscaleArmour = null !== (rs = Es.greyscaleArmour) && void 0 !== rs ? rs : Bs.c
+         this.sources = FF, this.onFailure = cF, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, AF.t)(this, FF)
+         }, this.fetchFile = null !== (iF = oF.fetchFile) && void 0 !== iF ? iF : FF => (0, KF.l)(FF), this.greyscaleArmour = null !== (bF = oF.greyscaleArmour) && void 0 !== bF ? bF : sF.b
```

#### 22. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L166)

```diff
-         this.glbWrittenImages.delete(ss), ds && this.setGlbImages(ss, void 0 !== xs && xs.length > 0 ? xs : void 0)
+         this.glbWrittenImages.delete(FF), cF && this.setGlbImages(FF, void 0 !== IF && IF.length > 0 ? IF : void 0)
```

#### 23. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L170)

```diff
-         this.glbTakenCount.set(ss, (null !== (xs = this.glbTakenCount.get(ss)) && void 0 !== xs ? xs : 0) + 1), void 0 === ds ? this.glbImages.delete(ss) : this.glbImages.set(ss, ds);
+         this.glbTakenCount.set(FF, (null !== (IF = this.glbTakenCount.get(FF)) && void 0 !== IF ? IF : 0) + 1), void 0 === cF ? this.glbImages.delete(FF) : this.glbImages.set(FF, cF);
```

#### 24. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L186)

```diff
-         if (this.UK) return;
+         if (this.lY) return;
```

#### 25. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L223)

```diff
-         this.UK = !0, this.loading.clear(), this.ready.length = 0;
+         this.lY = !0, this.loading.clear(), this.ready.length = 0;
```

#### 26. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L234)

```diff
-           this.UK || this.loading.get(ds) !== xs ? this.release(fs.id) : (this.loading.delete(ds), this.answered.set(fs.id, ss), this.ready.push({
+           this.lY || this.loading.get(cF) !== IF ? this.release(KF.id) : (this.loading.delete(cF), this.answered.set(KF.id, FF), this.ready.push({
```

#### 27. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L240)

```diff
-           if (this.UK || this.loading.get(ds) !== xs) return;
+           if (this.lY || this.loading.get(cF) !== IF) return;
```

#### 28. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L245)

```diff
-           const Bs = fs instanceof Gs.e && "decode" === fs.stage ? ws : Ls;
+           const sF = KF instanceof AF.d && "decode" === KF.stage ? QF : YF;
```

#### 29. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L276)

```diff
-             throw new Gs.e("fetch", `image kind ${ss.kind}`, {
+             throw new AF.d("fetch", `image kind ${FF.kind}`, {
```

#### 30. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L290)

```diff
-             throw new Gs.e("fetch", fs, {
+             throw new AF.d("fetch", KF, {
```

#### 31. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L297)

```diff
-         if (!fs) throw new Gs.e("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
+         if (!KF) throw new AF.d("decode", `image ${FF.index} of file ${2147483647&FF.word}`, {
```

#### 32. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L310)

```diff
-       return `${ds}:${xs}:${fs}`
+       return `${cF}:${IF}:${KF}`
```

#### 33. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L314) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L314)

```diff
-       if (null === ss) throw new Gs.e("fetch", `no URL for image ${is(ds)}`, {
+       if (null === FF) throw new AF.d("fetch", `no URL for image ${JF(cF)}`, {
```

#### 34. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L324)

```diff
-       return Xs.setUint8(0, ss.kind), Xs.setUint8(1, ss.index), Xs.setUint8(2, ds), Xs.setUint32(4, ss.word, !0), Xs.setUint32(8, null !== (fs = null === xs || void 0 === xs ? void 0 : xs.id) && void 0 !== fs ? fs : 0, !0), Xs.setUint16(12, Math.min(null !== (Bs = null === xs ||  … [truncated]
+       return iF.setUint8(0, FF.kind), iF.setUint8(1, FF.index), iF.setUint8(2, cF), iF.setUint32(4, FF.word, !0), iF.setUint32(8, null !== (KF = null === IF || void 0 === IF ? void 0 : IF.id) && void 0 !== KF ? KF : 0, !0), iF.setUint16(12, Math.min(null !== (sF = null === IF ||  … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L341)

```diff
-       const Gs = null !== (ds = fs.images) && void 0 !== ds ? ds : [];
+       const AF = null !== (cF = KF.images) && void 0 !== cF ? cF : [];
```

#### 36. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L347-L348) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L347-L348)

```diff
-         if (!Gs || 0 !== (null !== (xs = Gs.buffer) && void 0 !== xs ? xs : 0) || void 0 === Gs.byteLength) return null;
-         const Xs = null !== (Bs = Gs.byteOffset) && void 0 !== Bs ? Bs : 0,
+         if (!AF || 0 !== (null !== (IF = AF.buffer) && void 0 !== IF ? IF : 0) || void 0 === AF.byteLength) return null;
+         const iF = null !== (sF = AF.byteOffset) && void 0 !== sF ? sF : 0,
```

#### 37. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L354)

```diff
-   44578: (ss, ds, xs) => {
+   44217: (FF, cF, IF) => {
```

#### 38. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L356` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L356-L357) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L356)

```diff
-       d: () => qs,
+       c: () => rF,
+       e: () => AF,
```

#### 39. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L358-L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L358-L359)

```diff
-       i: () => Ns,
-       k: () => Ys
+       j: () => uF
```

#### 40. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L361-L362)

```diff
-     var fs = xs(44555),
-       Bs = xs(39277);
+     var KF = IF(44206),
+       sF = IF(39142);
```

#### 41. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L426)

```diff
-           return null !== (xs = null === (fs = ds()) || void 0 === fs ? void 0 : fs.armourAtlasUrl()) && void 0 !== xs ? xs : ss.armourAtlasUrl()
+           return null !== (IF = null === (KF = cF()) || void 0 === KF ? void 0 : KF.armourAtlasUrl()) && void 0 !== IF ? IF : FF.armourAtlasUrl()
```

#### 42. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L431)

```diff
-           const ss = await xs.e(49).then((() => xs(57563))).catch((() => null));
+           const FF = await IF.e(49).then((() => IF(57490))).catch((() => null));
```

#### 43. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L436)

```diff
-           return null !== (ss = null === (ds = await Xs()) || void 0 === ds ? void 0 : ds.blockImageName(xs)) && void 0 !== ss ? ss : null
+           return null !== (FF = null === (cF = await iF()) || void 0 === cF ? void 0 : cF.blockImageName(IF)) && void 0 !== FF ? FF : null
```

#### 44. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L442)

```diff
-       return (0, Bs.t)().catch((() => null))
+       return (0, sF.o)().catch((() => null))
```

#### 45. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L450)

```diff
-           Bs = null !== (ss = null === fs || void 0 === fs ? void 0 : fs.slice(fs.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
+           sF = null !== (FF = null === KF || void 0 === KF ? void 0 : KF.slice(KF.lastIndexOf("/") + 1)) && void 0 !== FF ? FF : null;
```

#### 46. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L465)

```diff
-       const ds = [fs.h.ArmourAtlas, fs.h.LifeformAtlas, fs.h.GroupAtlas, fs.h.BlockImage, fs.h.Particle];
+       const cF = [KF.i.ArmourAtlas, KF.i.LifeformAtlas, KF.i.GroupAtlas, KF.i.BlockImage, KF.i.Particle];
```

#### 47. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L468-L470` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L468-L470) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L468-L470)

```diff
-           case fs.h.Particle:
-             return ss.index === fs.j.Item;
-           case fs.h.LifeformAtlas:
+           case KF.i.Particle:
+             return FF.index === KF.k.Item;
+           case KF.i.LifeformAtlas:
```

#### 48. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L478)

```diff
-   44491: (ss, ds, xs) => {
+   44155: (FF, cF, IF) => {
```

#### 49. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L481-L483` → after: `L481-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L481-L483) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L481-L483)

```diff
-       g: () => Xs,
-       h: () => Bs,
-       j: () => Gs
+       i: () => iF,
+       l: () => sF,
+       m: () => AF
```

#### 50. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L504)

```diff
-       Promise.resolve().then((() => xs(131))).then((ds => {
+       Promise.resolve().then((() => IF(128))).then((cF => {
```

#### 51. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L515)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => xs(2102))).then((ds => {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => IF(2029))).then((cF => {
```

#### 52. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L530)

```diff
-   44459: (ss, ds, xs) => {
+   44129: (FF, cF, IF) => {
```

#### 53. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L532-L533` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L532-L533) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L532-L533)

```diff
-       b: () => rs,
-       e: () => Es
+       c: () => bF,
+       d: () => oF
```

#### 54. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L535-L539` → after: `L535-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L535-L539) · [Before (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L535-L539)

```diff
-     var fs = xs(38903),
-       Bs = xs(44437),
-       Gs = xs(5758),
-       Ys = xs(970),
-       Xs = xs(39141);
+     var KF = IF(38770),
+       sF = IF(44120),
+       AF = IF(5685),
+       uF = IF(980),
+       iF = IF(38993);
```

#### 55. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L541)

```diff
-       return await Promise.all([(0, Gs.k)(void 0, !0), (0, Ys.i)()]), (0, fs.t)(ss, Bs.d, {
+       return await Promise.all([(0, AF.f)(void 0, !0), (0, uF.n)()]), (0, KF.q)(FF, sF.f, {
```

#### 56. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L547)

```diff
-       return await (0, Gs.k)(void 0, !0), (0, fs.x)((0, Xs.k)())
+       return await (0, AF.f)(void 0, !0), (0, KF.u)((0, iF.k)())
```

#### 57. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L550)

```diff
-   38935: (ss, ds, xs) => {
+   38795: (FF, cF, IF) => {
```

#### 58. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L553-L555` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L553) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L553-L555)

```diff
-       g: () => qs,
-       h: () => ws,
-       i: () => Ns,
+       f: () => rF,
```

#### 59. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L557-L559` → after: `L555-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L555-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L555-L559) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L557-L559)

```diff
-       k: () => Ls,
-       o: () => Vs,
-       q: () => Ks
+       n: () => GF,
+       r: () => JF,
+       v: () => YF,
+       y: () => zF,
+       z: () => kF
```

#### 60. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L614)

```diff
-   44503: (ss, ds, xs) => {
+   44161: (FF, cF, IF) => {
```

#### 61. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L617-L619` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L618) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L617-L619)

```diff
-       d: () => Ks,
-       e: () => ps,
-       i: () => gs,
+       g: () => VF,
```

#### 62. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L620-L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L621)

```diff
-       m: () => Rs
+       o: () => tF,
+       s: () => fF
```

#### 63. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L623-L631` → after: `L623-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L623-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L623-L631) · [Before (L623-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L623-L631)

```diff
-     var fs = xs(842),
-       Bs = xs(16),
-       Gs = xs(19),
-       Ys = xs(4630),
-       Xs = xs(1536),
-       rs = xs(36556),
-       Es = xs(930),
-       qs = xs(117),
-       Ns = xs(838);
+     var KF = IF(850),
+       sF = IF(26),
+       AF = IF(34),
+       uF = IF(4569),
+       iF = IF(1509),
+       bF = IF(36356),
+       oF = IF(954),
+       rF = IF(120),
+       GF = IF(848);
```

#### 64. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L635)

```diff
-       const ds = (0, Ys.C)(),
+       const cF = (0, uF.Q)(),
```

#### 65. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L639-L640` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L639-L640) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L639-L640)

```diff
-             n: (0, Ys.s)(ss.pixelScale, ds),
-             pixelated: (0, Ys.q)(ss.pixelSmoothing)
+             n: (0, uF.F)(FF.pixelScale, cF),
+             pixelated: (0, uF.B)(FF.pixelSmoothing)
```

#### 66. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L643)

```diff
-       return xs.sampleCount > 1 && (0, rs.c)() && (xs.sampleCount = 1), xs.n = null !== (ss = (0, rs.o)()) && void 0 !== ss ? ss : xs.n, fs.f.includes((0, qs.getSoftwareRenderer)()) && (xs.sampleCount = 1, xs.n = Math.max(xs.n, (0, Ys.s)(Ns.v.pixelScale, ds))), xs
+       return IF.sampleCount > 1 && (0, bF.e)() && (IF.sampleCount = 1), IF.n = null !== (FF = (0, bF.s)()) && void 0 !== FF ? FF : IF.n, KF.i.includes((0, rF.getSoftwareRenderer)()) && (IF.sampleCount = 1, IF.n = Math.max(IF.n, (0, uF.F)(GF.w.pixelScale, cF))), IF
```

#### 67. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L657)

```diff
-         ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Ls = ss, ws = new Ys.c(ss, is)
+         FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), YF = FF, QF = new uF.d(FF, JF)
```

#### 68. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L663)

```diff
-       const ds = (0, Ys.j)(),
+       const cF = (0, uF.o)(),
```

#### 69. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L665)

```diff
-       return (0, Ys.g)(xs, fs, ds, ss.n)
+       return (0, uF.j)(IF, KF, cF, FF.n)
```

#### 70. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L670)

```diff
-       const Gs = (0, Ys.j)(),
+       const AF = (0, uF.o)(),
```

#### 71. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L673-L674) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L673-L674)

```diff
-       const qs = (0, Ys.g)(rs, Es, Gs, Ks().n);
-       return (0, Ys.e)(ss, qs), ss.style.left = `${null!==(ds=null===(xs=Fs)||void 0===xs?void 0:xs.rect.left)&&void 0!==ds?ds:0}px`, ss.style.top = `${null!==(fs=null===(Bs=Fs)||void 0===Bs?void 0:Bs.rect.top)&&void 0!==fs?fs:0}px`, (0, Xs.nb)(ss.style, Fs), qs
+       const rF = (0, uF.j)(bF, oF, AF, kF().n);
+       return (0, uF.f)(FF, rF), FF.style.left = `${null!==(cF=null===(IF=BF)||void 0===IF?void 0:IF.rect.left)&&void 0!==cF?cF:0}px`, FF.style.top = `${null!==(KF=null===(sF=BF)||void 0===sF?void 0:sF.rect.top)&&void 0!==KF?KF:0}px`, (0, iF.bb)(FF.style, BF), rF
```

#### 72. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L678)

```diff
-       Fs = ss, Os(), (0, Xs.eb)(Ls.style, ss, ""), is()
+       BF = FF, SF(), (0, iF.V)(YF.style, FF, ""), JF()
```

#### 73. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L682)

```diff
-       ss.style.imageRendering = (0, Ys.G)(ds.pixelated)
+       FF.style.imageRendering = (0, uF.S)(cF.pixelated)
```

#### 74. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L686)

```diff
-       const xs = (0, Gs.m)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const IF = (0, AF.o)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 75. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L689-L690` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L689-L690) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L689-L690)

```diff
-         fs = (0, rs.C)(ds),
-         Bs = (0, Es.j)(ds);
+         KF = (0, bF.A)(cF),
+         sF = (0, oF.n)(cF);
```

#### 76. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L696)

```diff
-   44580: (ss, ds, xs) => {
+   44219: (FF, cF, IF) => {
```

#### 77. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L700-L701` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L700-L701) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L700-L701)

```diff
-     var fs = xs(44582),
-       Bs = xs(44578);
+     var KF = IF(44227),
+       sF = IF(44217);
```

#### 78. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L743)

```diff
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, fs.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, KF.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 79. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L745)

```diff
-     }(Bs.g)
+     }(sF.e)
```

#### 80. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L747)

```diff
-   44571: (ss, ds, xs) => {
+   44213: (FF, cF, IF) => {
```

#### 81. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L749-L750` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L749) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L749-L750)

```diff
-       e: () => Xs,
-       f: () => Os,
+       d: () => iF,
```

#### 82. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L752-L755` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L751-L755) · [Before (L752-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L752-L755)

```diff
-       l: () => Rs,
-       p: () => es,
-       r: () => bs,
-       v: () => Ws
+       k: () => bF,
+       o: () => fF,
+       q: () => pF,
+       t: () => eF,
+       w: () => DF
```

#### 83. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L757)

```diff
-     var fs = xs(2827);
+     var KF = IF(2729);
```

#### 84. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L763)

```diff
-         super(`${"fetch"===ss?"fetching":"decoding"} ${ds} failed`, xs), this.stage = ss, this.source = ds, this.name = "ShellImageError"
+         super(`${"fetch"===FF?"fetching":"decoding"} ${cF} failed`, IF), this.stage = FF, this.source = cF, this.name = "ShellImageError"
```

#### 85. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L767)

```diff
-       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.M,
+       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.G,
```

#### 86. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L769)

```diff
-       return qs(await Es(ss, ds), "string" === typeof ss ? ss : null, xs)
+       return rF(await oF(FF, cF), "string" === typeof FF ? FF : null, IF)
```

#### 87. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L792)

```diff
-         throw new Xs("decode", null !== ds && void 0 !== ds ? ds : `${ss.byteLength} bytes`, {
+         throw new iF("decode", null !== cF && void 0 !== cF ? cF : `${FF.byteLength} bytes`, {
```

#### 88. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L808)

```diff
-         null === (ds = ss.UGs) || void 0 === ds || ds.call(ss, gs);
+         null === (cF = FF.DuF) || void 0 === cF || cF.call(FF, RF);
```

#### 89. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L815)

```diff
-       Ls.has(ds) && void 0 !== ss.ZGs ? ss.ZGs(ds, xs) : ss.TGs(ds, xs)
+       YF.has(cF) && void 0 !== FF.xuF ? FF.xuF(cF, IF) : FF.LuF(cF, IF)
```

#### 90. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L827)

```diff
-         ds.decoding = !1, ds.failures++, 1 === ds.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, xs), setTimeout((() => {
+         cF.decoding = !1, cF.failures++, 1 === cF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, IF), setTimeout((() => {
```

#### 91. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L838)

```diff
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs.M,
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF.G,
```

#### 92. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L846)

```diff
-               ds = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
+               cF = null !== (FF = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== FF ? FF : window.localStorage.getItem("labAtlasReuse")
```

#### 93. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L853)

```diff
-           const Bs = `${xs} ${ss}`,
+           const sF = `${IF} ${FF}`,
```

#### 94. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L875)

```diff
-       const Gs = "string" === typeof ss ? ss : null,
+       const AF = "string" === typeof FF ? FF : null,
```

#### 95. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L903)

```diff
-       void 0 !== ds && ds.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : cs(ss)
+       void 0 !== cF && cF.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${FF} is shared: releaseHeldImage releases it once its last holder does`) : LF(FF)
```

#### 96. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L912)

```diff
-       null === (ds = Ns) || void 0 === ds || ds.CGs(ss)
+       null === (cF = GF) || void 0 === cF || cF.auF(FF)
```

#### 97. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L915-L916` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L915-L916) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L915-L916)

```diff
-   44452: (ss, ds, xs) => {
-     ss.exports = xs.p + "static/media/bloxd_wasm_models_bg.ac69aa4d8da1c6068635.wasm"
+   44125: (FF, cF, IF) => {
+     FF.exports = IF.p + "static/media/bloxd_wasm_models_bg.08f5788639a4b0c63f70.wasm"
```

#### 98. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L918-L919) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L918-L919)

```diff
-   44446: (ss, ds, xs) => {
-     ss.exports = xs.p + "static/media/bloxd_wasm_workers_bg.2080cd1f18cd231e1561.wasm"
+   44122: (FF, cF, IF) => {
+     FF.exports = IF.p + "static/media/bloxd_wasm_workers_bg.b42ab0567cc0d14cf296.wasm"
```

#### 99. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L921)

```diff
-   41220: ss => {
+   40963: FF => {
```

#### 100. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L924)

```diff
-   41208: ss => {
+   40951: FF => {
```

#### 101. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L927) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L927)

```diff
-   41226: ss => {
+   40966: FF => {
```

#### 102. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L930)

```diff
-   41200: ss => {
+   40943: FF => {
```

#### 103. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L933)

```diff
-   41211: ss => {
+   40958: FF => {
```

#### 104. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L936)

```diff
-   44437: (ss, ds, xs) => {
+   44120: (FF, cF, IF) => {
```

#### 105. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L938-L939` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L938-L939) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L938-L939)

```diff
-       b: () => Bs,
-       d: () => fs
+       e: () => sF,
+       f: () => KF
```

#### 106. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L944)

```diff
-         return new xs.U(xs(44446))
+         return new IF.U(IF(44122))
```

#### 107. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/268.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/268.js#L950)

```diff
-         return new xs.U(xs(44452))
+         return new IF.U(IF(44125))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (120 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   39091: (ss, ds, xs) => {
+   38941: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L6-L7)

```diff
-       b: () => Xs,
-       d: () => Ys
+       d: () => iF,
+       h: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L9)

```diff
-     var fs = xs(5169);
+     var KF = IF(5078);
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L14)

```diff
-       return Gs ??= xs.e(267).then((() => xs(38923))).then((ss => {
+       return AF ??= IF.e(267).then((() => IF(38784))).then((FF => {
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L22)

```diff
-             Gs = (0, fs.u)(ds);
+             AF = (0, KF.v)(cF);
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L26)

```diff
-             for (const Xs of xs.split(fs.r)) Bs.add(Xs);
+             for (const iF of IF.split(KF.s)) sF.add(iF);
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L28)

```diff
-         }(ds.split(fs.r), xs, Gs)
+         }(cF.split(KF.s), IF, AF)
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L39)

```diff
-   38990: (ss, ds, xs) => {
+   38837: (FF, cF, IF) => {
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L41-L42)

```diff
-       e: () => es,
-       f: () => cs,
+       c: () => pF,
+       g: () => LF,
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L44)

```diff
-       k: () => vs
+       j: () => xF
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L46-L47)

```diff
-     var fs = xs(38998),
-       Bs = xs(8712),
+     var KF = IF(38846),
+       sF = IF(8728),
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L49-L63` → after: `L49-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L49-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L49-L63) · [Before (L49-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L49-L63)

```diff
-       Ys = xs(39002),
-       Xs = xs(39010),
-       rs = xs(39015),
-       Es = xs(9147),
-       qs = xs(9277),
-       Ns = xs(39024),
-       Ks = xs(9495),
-       ws = xs(8559),
-       Ls = xs(9772),
-       Vs = xs(39026),
-       Fs = xs(39033),
-       is = xs(9800),
-       Os = xs(39040),
-       ps = xs(39043),
-       us = xs(456);
+       uF = IF(38851),
+       iF = IF(38855),
+       bF = IF(38858),
+       oF = IF(9134),
+       rF = IF(9258),
+       GF = IF(38867),
+       kF = IF(9453),
+       QF = IF(8583),
+       YF = IF(9729),
+       zF = IF(38876),
+       BF = IF(38879),
+       JF = IF(9753),
+       SF = IF(38884),
+       VF = IF(38892),
+       tF = IF(450);
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/269.js#L65-L66) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/269.js#L65-L66)

```diff
-         redTeam: Gs.d,
-         blueTeam: Fs.f,
+         redTeam: AF.e,
+         blueTeam: BF.e,
```
