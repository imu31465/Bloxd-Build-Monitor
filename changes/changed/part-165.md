# Changed — Bundle Modifications Report (Part 165 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `165 / 231` (**425** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 164](part-164.md) · [Part 166 →](part-166.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5842 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 3930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26343-L26346` → after: `L26948-L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L26948-L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L26948-L26951) · [Before (L26343-L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26343-L26346)

```diff
-           for (let as = 0; as < Ms.length; as += 3) {
-             const bs = os(Ms[as] * ss, qs, gs),
-               Bs = os(Ms[as + 1] * ss, Ps, vs),
-               Os = os(Ms[as + 2] * ss, Ys, Fs);
+           for (let os = 0; os < Cs.length; os += 3) {
+             const Ps = qs(Cs[os] * ss, ts, Os),
+               fs = qs(Cs[os + 1] * ss, ks, zs),
+               Hs = qs(Cs[os + 2] * ss, Es, hs);
```

#### 3931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26350-L26351` → after: `L26955-L26956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L26955-L26956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L26955-L26956) · [Before (L26350-L26351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26350-L26351)

```diff
-           const Bs = 1 << as;
-           this.pending & Bs && (zs = Math.min(zs, bs[3 * as]), Xs = Math.min(Xs, bs[3 * as + 1]), ds = Math.min(ds, bs[3 * as + 2])), this.pending |= Bs, bs[3 * as] = zs, bs[3 * as + 1] = Xs, bs[3 * as + 2] = ds, this.pendingNext[as] = zs, this.drawRegion(as, zs, Xs, ds)
+           const fs = 1 << os;
+           this.pending & fs && (ps = Math.min(ps, Ps[3 * os]), xs = Math.min(xs, Ps[3 * os + 1]), Ds = Math.min(Ds, Ps[3 * os + 2])), this.pending |= fs, Ps[3 * os] = ps, Ps[3 * os + 1] = xs, Ps[3 * os + 2] = Ds, this.pendingNext[os] = ps, this.drawRegion(os, ps, xs, Ds)
```

#### 3932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26355` → after: `L26960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L26960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L26960) · [Before (L26355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26355)

```diff
-         const ss = as.f;
+         const ss = os.e;
```

#### 3933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26359` → after: `L26964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L26964) · [Before (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26359)

```diff
-         const ss = as.f,
+         const ss = os.e,
```

#### 3934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26383` → after: `L26988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R26988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L26988) · [Before (L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26383)

```diff
-             Hs = qs * gs,
+             as = ts * Os,
```

#### 3935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26399` → after: `L27004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27004) · [Before (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26399)

```diff
-                 if (ls + Ms + ss <= 1) qs = ls + Ms + ss === 0 ? Xs[Ys] & Ds ? Gs : 63 : ls > 0 ? Zs(Ss[Ys - ps], Xs[Ys - ps], ns, !0, ds) : Ms > 0 ? Zs(Ss[Ys - Hs], Xs[Ys - Hs], Is, !0, ds) : Zs(Ss[Ys - Ks], Xs[Ys - Ks], ks, !0, ds);
+                 if (gs + Cs + ss <= 1) ts = gs + Cs + ss === 0 ? xs[Es] & Ms ? Xs : 63 : gs > 0 ? As(Vs[Es - Gs], xs[Es - Gs], Bs, !0, Ds) : Cs > 0 ? As(Vs[Es - as], xs[Es - as], bs, !0, Ds) : As(Vs[Es - Fs], xs[Es - Fs], cs, !0, Ds);
```

#### 3936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26405` → after: `L27010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27010) · [Before (L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26405)

```diff
-                       qs = ss & ts || Ms & Ds ? Gs : ss & ds[Ms * as.g + ns] ? xs : 0
+                       ts = ss & ws || Cs & Ms ? Xs : ss & Ds[Cs * os.h + Bs] ? Ks : 0
```

#### 3937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26409` → after: `L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27014) · [Before (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26409)

```diff
-                     const ss = Ss[Ys - Hs];
+                     const ss = Vs[Es - as];
```

#### 3938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26411-L26412` → after: `L27016-L27017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27016-L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27016-L27017) · [Before (L26411-L26412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26411-L26412)

```diff
-                       const Ms = Xs[Ys - Hs];
-                       qs |= ss & ts || Ms & Ds ? Gs : ss & ds[Ms * as.g + Is] ? Ls : 0
+                       const Cs = xs[Es - as];
+                       ts |= ss & ws || Cs & Ms ? Xs : ss & Ds[Cs * os.h + bs] ? Rs : 0
```

#### 3939. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26419` → after: `L27024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27024) · [Before (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26419)

```diff
-                       qs |= ss & ts || Ms & Ds ? Gs : ss & ds[Ms * as.g + ks] ? Ts : 0
+                       ts |= ss & ws || Cs & Ms ? Xs : ss & Ds[Cs * os.h + cs] ? Ls : 0
```

#### 3940. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26434` → after: `L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27039) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26434)

```diff
-         const bs = as.f,
+         const Ps = os.e,
```

#### 3941. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26442-L26444` → after: `L27047-L27049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27047-L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27047-L27049) · [Before (L26442-L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26442-L26444)

```diff
-           is = Math.min(Ys, os > 0 ? gs - 1 - zs : zs),
-           Ds = Bs > 0 ? vs - 1 - Xs : Xs,
-           ts = Os > 0 ? Fs - 1 - ds : ds,
+           Ts = Math.min(Es, qs > 0 ? Os - 1 - ps : ps),
+           Ms = fs > 0 ? zs - 1 - xs : xs,
+           ws = Hs > 0 ? hs - 1 - Ds : Ds,
```

#### 3942. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26446` → after: `L27051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27051) · [Before (L26446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26446)

```diff
-         return Gs[0] = Math.floor((os > 0 ? zs + Ms : zs - is) / bs), Gs[1] = Math.floor((os > 0 ? zs + is : zs - Ms) / bs), Gs[2] = Math.floor((Bs > 0 ? Xs + qs : Xs - Ds) / bs), Gs[3] = Math.floor((Bs > 0 ? Xs + Ds : Xs - qs) / bs), Gs[4] = Math.floor((Os > 0 ? ds + Ps : ds - t … [truncated]
+         return Xs[0] = Math.floor((qs > 0 ? ps + Cs : ps - Ts) / Ps), Xs[1] = Math.floor((qs > 0 ? ps + Ts : ps - Cs) / Ps), Xs[2] = Math.floor((fs > 0 ? xs + ts : xs - Ms) / Ps), Xs[3] = Math.floor((fs > 0 ? xs + Ms : xs - ts) / Ps), Xs[4] = Math.floor((Hs > 0 ? Ds + ks : Ds - w … [truncated]
```

#### 3943. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26449-L26450` → after: `L27054-L27055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27054-L27055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27054-L27055) · [Before (L26449-L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26449-L26450)

```diff
-         const [as, Ys, bs, gs, vs, Fs] = this.regionChunks(ss, Ms, qs, Ps, 1 / 0), [, zs, Xs] = this.size;
-         for (let ds = as; ds <= Ys; ds++)
+         const [os, Es, Ps, Os, zs, hs] = this.regionChunks(ss, Cs, ts, ks, 1 / 0), [, ps, xs] = this.size;
+         for (let Ds = os; Ds <= Es; Ds++)
```

#### 3944. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26454` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27059) · [Before (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26454)

```diff
-         const bs = as.f,
+         const Ps = os.e,
```

#### 3945. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26463` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27068) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26463)

```diff
-         for (let as = Ds; as <= ts; as++)
+         for (let os = Ms; os <= ws; os++)
```

#### 3946. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26467-L26469` → after: `L27072-L27074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27072-L27074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27072-L27074) · [Before (L26467-L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26467-L26469)

```diff
-               for (let Ps = as * bs; Ps < as * bs + bs && !qs; Ps++)
-                 for (let as = ss * bs; as < ss * bs + bs && !qs; as++) {
-                   let ss = (Ps * ds + as) * os + Ms * bs;
+               for (let ks = os * Ps; ks < os * Ps + Ps && !ts; ks++)
+                 for (let os = ss * Ps; os < ss * Ps + Ps && !ts; os++) {
+                   let ss = (ks * Ds + os) * qs + Cs * Ps;
```

#### 3947. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26471-L26473` → after: `L27076-L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27076-L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27076-L27078) · [Before (L26471-L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26471-L26473)

```diff
-                     if (Ps !== Bs && as !== Os && Ys !== is) {
-                       const Ms = (Ps < Bs ? 1 : 0) | (as < Os ? 2 : 0) | (Ys < is ? 4 : 0);
-                       qs = 0 !== Es[Ms][ss] || this.isPending(Ms, Math.abs(Ps - Bs), Math.abs(as - Os), Math.abs(Ys - is))
+                     if (ks !== fs && os !== Hs && Es !== Ts) {
+                       const Cs = (ks < fs ? 1 : 0) | (os < Hs ? 2 : 0) | (Es < Ts ? 4 : 0);
+                       ts = 0 !== vs[Cs][ss] || this.isPending(Cs, Math.abs(ks - fs), Math.abs(os - Hs), Math.abs(Es - Ts))
```

#### 3948. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26476-L26478` → after: `L27081-L27083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27081-L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27081-L27083) · [Before (L26476-L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26476-L26478)

```diff
-                         const bs = 1 & Ms ? Bs - Ps : Ps - Bs,
-                           gs = 2 & Ms ? Os - as : as - Os,
-                           vs = 4 & Ms ? is - Ys : Ys - is;
+                         const Ps = 1 & Cs ? fs - ks : ks - fs,
+                           Os = 2 & Cs ? Hs - os : os - Hs,
+                           zs = 4 & Cs ? Ts - Es : Es - Ts;
```

#### 3949. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26482` → after: `L27087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27087) · [Before (L26482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26482)

```diff
-               Ws[(as * zs + ss) * Xs + Ms] = qs ? 1 : 0
+               ns[(os * ps + ss) * xs + Cs] = ts ? 1 : 0
```

#### 3950. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26495-L26497` → after: `L27100-L27102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27100-L27102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27100-L27102) · [Before (L26495-L26497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26495-L26497)

```diff
-           const as = this.ringStep(Ps),
-             Ys = this.ringRecords[ss - as],
-             bs = Ys ? Ys.stamps[Ps] : this.ringAir[3 * (ss - as) + Ps];
+           const os = this.ringStep(ks),
+             Es = this.ringRecords[ss - os],
+             Ps = Es ? Es.stamps[ks] : this.ringAir[3 * (ss - os) + ks];
```

#### 3951. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26499` → after: `L27104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27104) · [Before (L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26499)

```diff
-           if (!this.planeSealed(ss + as, Ps, qs[Ps])) return !1
+           if (!this.planeSealed(ss + os, ks, ts[ks])) return !1
```

#### 3952. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26519` → after: `L27124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27124) · [Before (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26519)

```diff
-         return 0 === ss ? (this.size[1] + 2) * Ms : 1 === ss ? Ms : 1
+         return 0 === ss ? (this.size[1] + 2) * Cs : 1 === ss ? Cs : 1
```

#### 3953. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26530-L26531` → after: `L27135-L27136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27135-L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27135-L27136) · [Before (L26530-L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26530-L26531)

```diff
-       const Ps = ss + as.f - 1;
-       return (qs > 0 ? Ps - Ms : Ms - ss) < 0 ? -1 : Math.max(0, qs > 0 ? ss - Ms : Ms - Ps)
+       const ks = ss + os.e - 1;
+       return (ts > 0 ? ks - Cs : Cs - ss) < 0 ? -1 : Math.max(0, ts > 0 ? ss - Cs : Cs - ks)
```

#### 3954. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26547` → after: `L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27152) · [Before (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26547)

```diff
-       return 0 === ss ? 0 : ss & ts || Ms & Ds ? Gs : Ps || ss & Ys[Ms * as.g + qs] ? 1 << (1 ^ qs) : 0
+       return 0 === ss ? 0 : ss & ws || Cs & Ms ? Xs : ks || ss & Es[Cs * os.h + ts] ? 1 << (1 ^ ts) : 0
```

#### 3955. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26553` → after: `L27158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27158) · [Before (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26553)

```diff
-       if (0 === Qs.length && (Us = new Uint8Array((as.d + 1) * as.g), Qs = new Uint8Array(as.d + 1)), !Qs[ss]) {
+       if (0 === us.length && (Ss = new Uint8Array((os.c + 1) * os.h), us = new Uint8Array(os.c + 1)), !us[ss]) {
```

#### 3956. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26555` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27160) · [Before (L26555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26555)

```diff
-         for (let Ms = 0; Ms < as.g; Ms++) Us[ss * as.g + Ms] = (0, as.x)(ss, Ms)
+         for (let Cs = 0; Cs < os.h; Cs++) Ss[ss * os.h + Cs] = (0, os.w)(ss, Cs)
```

#### 3957. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26559` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27164) · [Before (L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26559)

```diff
-   40483: (ss, Ms, qs) => {
+   40528: (ss, Cs, ts) => {
```

#### 3958. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26561-L26564` → after: `L27166-L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27166-L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27166-L27169) · [Before (L26561-L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26561-L26564)

```diff
-       d: () => as,
-       f: () => bs,
-       g: () => Ps,
-       k: () => ds,
+       c: () => os,
+       e: () => Ps,
+       h: () => ks,
+       l: () => Ds,
```

#### 3959. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26566-L26568` → after: `L27171-L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27171-L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27171-L27173) · [Before (L26566-L26568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26566-L26568)

```diff
-       q: () => is,
-       t: () => Xs,
-       x: () => zs
+       r: () => Ts,
+       u: () => xs,
+       w: () => ps
```

#### 3960. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26571` → after: `L27176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27176) · [Before (L26571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26571)

```diff
-       as = 32767,
+       os = 32767,
```

#### 3961. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26592` → after: `L27197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27197) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26592)

```diff
-       for (let as = 0; as < Ps; as++) as !== Ms && ss & vs[Ms][as] && (qs |= 1 << as);
+       for (let os = 0; os < ks; os++) os !== Cs && ss & zs[Cs][os] && (ts |= 1 << os);
```

#### 3962. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26613` → after: `L27218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27218) · [Before (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26613)

```diff
-     function Os(ss, Ms, qs, Ps, as) {
+     function Hs(ss, Cs, ts, ks, os) {
```

#### 3963. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26617` → after: `L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27222) · [Before (L26617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26617)

```diff
-       if (gs > Bs) return function(ss, Ms, qs, Ps, as) {
+       if (Os > fs) return function(ss, Cs, ts, ks, os) {
```

#### 3964. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26626-L26627` → after: `L27231-L27232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27231-L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27231-L27232) · [Before (L26626-L26627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26626-L26627)

```diff
-             for (let Ys = 0; Ys < bs; Ys++) as[Xs(ds, Ps, Ys)] = Gs(ss, Ms, qs, gs, vs, ds * Fs, Ps * Fs, Ys * Fs, Fs, zs)
-       }(ss, Ms, qs, Ps, as), !0;
+             for (let Es = 0; Es < Ps; Es++) os[xs(Ds, ks, Es)] = Xs(ss, Cs, ts, Os, zs, Ds * hs, ks * hs, Es * hs, hs, ps)
+       }(ss, Cs, ts, ks, os), !0;
```

#### 3965. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26642-L26644` → after: `L27247-L27249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27247-L27249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27247-L27249) · [Before (L26642-L26644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26642-L26644)

```diff
-           const as = null === Ys ? os : Ys[Ps];
-           if (as !== os) {
-             const ss = qs[as] ? 0 : Zs;
+           const os = null === Es ? qs : Es[ks];
+           if (os !== qs) {
+             const ss = ts[os] ? 0 : As;
```

#### 3966. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26657` → after: `L27262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27262) · [Before (L26657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26657)

```diff
-           for (let qs = 0; qs < vs; qs++) as[Xs(bs, ss, qs)] = Ds(ds, Os, is, ts, bs * gs, ss * gs, qs, gs, Ms, Zs);
+           for (let ts = 0; ts < zs; ts++) os[xs(Ps, ss, ts)] = Ms(Ds, Hs, Ts, ws, Ps * Os, ss * Os, ts, Os, Cs, As);
```

#### 3967. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26664` → after: `L27269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27269) · [Before (L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26664)

```diff
-       return Ms ? vs.fill(as) : Os(ss, qs, Ps, Ys, vs, bs) ? vs : null
+       return Cs ? zs.fill(os) : Hs(ss, ts, ks, Es, zs, Ps) ? zs : null
```

#### 3968. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26675-L26676` → after: `L27280-L27281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27280-L27281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27280-L27281) · [Before (L26675-L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26675-L26676)

```diff
-       for (let as = gs; as <= Os; as++)
-         for (let Ms = vs, qs = (as * ds + vs) * Bs + zs; Ms <= is; Ms++, qs += Bs) Zs |= ss[qs], Us &= ss[qs];
+       for (let os = Os; os <= Hs; os++)
+         for (let Cs = zs, ts = (os * Ds + zs) * fs + ps; Cs <= Ts; Cs++, ts += fs) As |= ss[ts], Ss &= ss[ts];
```

#### 3969. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26678` → after: `L27283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27283) · [Before (L26678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26678)

```diff
-       if (Us === os) return as;
+       if (Ss === qs) return os;
```

#### 3970. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26698` → after: `L27303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27303) · [Before (L26698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26698)

```diff
-               if (1 & bs && (Ws |= 16), bs & Gs && (Ws |= 32), zs === gs ? Ws |= 1 : Us = ts(ss, Ms, qs, Ps, Us, Ys - Ds, bs), zs === Os ? Ws |= 2 : Us = ts(ss, Ms, qs, Ps, Us, Ys + Ds, bs), Xs === vs ? Ws |= 4 : Us = ts(ss, Ms, qs, Ps, Us, Ys - Bs, bs), Xs === is ? Ws |= 8 : Us  … [truncated]
+               if (1 & Ps && (ns |= 16), Ps & Xs && (ns |= 32), ps === Os ? ns |= 1 : Ss = ws(ss, Cs, ts, ks, Ss, Es - Ms, Ps), ps === Hs ? ns |= 2 : Ss = ws(ss, Cs, ts, ks, Ss, Es + Ms, Ps), xs === zs ? ns |= 4 : Ss = ws(ss, Cs, ts, ks, Ss, Es - fs, Ps), xs === Ts ? ns |= 8 : Ss  … [truncated]
```

#### 3971. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26700` → after: `L27305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27305) · [Before (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26700)

```diff
-             if (Qs |= Fs[Ws], Qs === as) return Qs;
+             if (us |= hs[ns], us === os) return us;
```

#### 3972. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26707` → after: `L27312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27312) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26707)

```diff
-     function ts(ss, Ms, qs, Ps, as, Ys, bs) {
+     function ws(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 3973. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26710` → after: `L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27315) · [Before (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26710)

```diff
-       if (0 === vs) return as;
+       if (0 === zs) return os;
```

#### 3974. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26719` → after: `L27324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27324) · [Before (L26719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26719)

```diff
-       return Ms[Ys] |= Fs, qs[as] = Ys, Ps[as] = Fs, as + 1
+       return Cs[Es] |= hs, ts[os] = Es, ks[os] = hs, os + 1
```

#### 3975. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26743` → after: `L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27348) · [Before (L26743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26743)

```diff
-               if (qs === bs ? ts |= 1 : Ds(ss - Xs), qs === ds ? ts |= 2 : Ds(ss + Xs), Ps === gs ? ts |= 4 : Ds(ss - Ms), Ps === os ? ts |= 8 : Ds(ss + Ms), Fs === vs ? ts |= 16 : Ds(ss - 1), Fs === Bs ? ts |= 32 : Ds(ss + 1), 63 === ts) return as
+               if (ts === Ps ? ws |= 1 : Ms(ss - xs), ts === Ds ? ws |= 2 : Ms(ss + xs), ks === Os ? ws |= 4 : Ms(ss - Cs), ks === qs ? ws |= 8 : Ms(ss + Cs), hs === zs ? ws |= 16 : Ms(ss - 1), hs === fs ? ws |= 32 : Ms(ss + 1), 63 === ws) return os
```

#### 3976. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26745` → after: `L27350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27350) · [Before (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26745)

```diff
-             if (Os |= Fs[ts], Os === as) return Os
+             if (Hs |= hs[ws], Hs === os) return Hs
```

#### 3977. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26758` → after: `L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27363) · [Before (L26758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26758)

```diff
-   41463: (ss, Ms, qs) => {
+   41513: (ss, Cs, ts) => {
```

#### 3978. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26760` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27365) · [Before (L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26760)

```diff
-       b: () => bs
+       d: () => Ps
```

#### 3979. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26762-L26764` → after: `L27367-L27369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27367-L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27367-L27369) · [Before (L26762-L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26762-L26764)

```diff
-     var Ps = qs(4550),
-       as = qs.n(Ps),
-       Ys = qs(40781);
+     var ks = ts(4627),
+       os = ts.n(ks),
+       Es = ts(40815);
```

#### 3980. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26770` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27375) · [Before (L26770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26770)

```diff
-         return 32 === ss && Ms.isBloxdWasmReady() ? new bs(ss, Ms, Ms.getBloxdWasm().pq.Oo(), qs) : bs.js(ss)
+         return 32 === ss && Cs.isBloxdWasmReady() ? new Ps(ss, Cs, Cs.getBloxdWasm().EC.Lq(), ts) : Ps.js(ss)
```

#### 3981. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26773` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27378) · [Before (L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26773)

```diff
-         this.size = ss, this.wasm = Ms, this.mz = Ps, this.volume = void 0, this.ZX = void 0, this.fb = new Map, this.unsubscribe = [], this.volume = ss * ss * ss, this.ZX = qs, Ms && this.unsubscribe.push(Ms.onBloxdWasmMemoryGrown((ss => {
+         this.size = ss, this.wasm = Cs, this.Rx = ks, this.volume = void 0, this.OD = void 0, this.hO = new Map, this.unsubscribe = [], this.volume = ss * ss * ss, this.OD = ts, Cs && this.unsubscribe.push(Cs.onBloxdWasmMemoryGrown((ss => {
```

#### 3982. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26780` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27385) · [Before (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26780)

```diff
-         return this.ZX
+         return this.OD
```

#### 3983. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26782-L26783` → after: `L27387-L27388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27387-L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27387-L27388) · [Before (L26782-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26782-L26783)

```diff
-       zos() {
-         return this.ZX ? null : this.newArray()
+       Vqs() {
+         return this.OD ? null : this.newArray()
```

#### 3984. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26786` → after: `L27391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27391) · [Before (L26786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26786)

```diff
-         if (ss && (this.fb.has(ss) || !this.ZX)) return ss;
+         if (ss && (this.hO.has(ss) || !this.OD)) return ss;
```

#### 3985. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26788` → after: `L27393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27393) · [Before (L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26788)

```diff
-           const qs = Ms.wd(!ss);
+           const ts = Cs.Aq(!ss);
```

#### 3986. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26791` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27396) · [Before (L26791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26791)

```diff
-             ptr: Ms.fo(qs)
+             ptr: Cs.Cf(ts)
```

#### 3987. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26797-L26798` → after: `L27402-L27403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27402-L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27402-L27403) · [Before (L26797-L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26797-L26798)

```diff
-         const Ps = as()(qs, [this.size, this.size, this.size]);
-         return this.fb.set(Ps, Ms), Ps
+         const ks = os()(ts, [this.size, this.size, this.size]);
+         return this.hO.set(ks, Cs), ks
```

#### 3988. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26801-L26803` → after: `L27406-L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27406-L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27406-L27408) · [Before (L26801-L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26801-L26803)

```diff
-         const Ms = this.fb.get(ss);
-         return Ms && this.ZX ? {
-           ZX: this.ZX,
+         const Cs = this.hO.get(ss);
+         return Cs && this.OD ? {
+           OD: this.OD,
```

#### 3989. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26808-L26809` → after: `L27413-L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27413-L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27413-L27414) · [Before (L26808-L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26808-L26809)

```diff
-         if (!this.ZX) return null;
-         for (const Ms of this.fb.values())
+         if (!this.OD) return null;
+         for (const Cs of this.hO.values())
```

#### 3990. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26814-L26816` → after: `L27419-L27421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27419-L27421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27419-L27421) · [Before (L26814-L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26814-L26816)

```diff
-         const as = this.fb.get(Ps);
-         as && this.call("placing a chunk", (Ps => {
-           Ps.Go(ss, Ms, qs, as.slot)
+         const os = this.hO.get(ks);
+         os && this.call("placing a chunk", (ks => {
+           ks.Wq(ss, Cs, ts, os.slot)
```

#### 3991. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26820-L26822` → after: `L27425-L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27425-L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27425-L27427) · [Before (L26820-L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26820-L26822)

```diff
-         const Ms = this.fb.get(ss);
-         Ms && (this.fb.delete(ss), ss.data = new Uint16Array(0), this.call("freeing a chunk's slot", (ss => {
-           ss.bo(Ms.slot)
+         const Cs = this.hO.get(ss);
+         Cs && (this.hO.delete(ss), ss.data = new Uint16Array(0), this.call("freeing a chunk's slot", (ss => {
+           ss.aq(Cs.slot)
```

#### 3992. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26826-L26828` → after: `L27431-L27433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27431-L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27431-L27433) · [Before (L26826-L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26826-L26828)

```diff
-         const Ms = this.fb.get(ss),
-           qs = Ms && this.call("encoding a chunk", (ss => ss.Po(Ms.slot)));
-         return null !== qs && void 0 !== qs ? qs : Ys.encode(ss.data)
+         const Cs = this.hO.get(ss),
+           ts = Cs && this.call("encoding a chunk", (ss => ss.lq(Cs.slot)));
+         return null !== ts && void 0 !== ts ? ts : Es.encode(ss.data)
```

#### 3993. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26831` → after: `L27436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27436) · [Before (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26831)

```diff
-         return this.fb.size
+         return this.hO.size
```

#### 3994. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26835-L26836` → after: `L27440-L27441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27440-L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27440-L27441) · [Before (L26835-L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26835-L26836)

```diff
-         const qs = null !== (ss = null === (Ms = this.ZX) || void 0 === Ms ? void 0 : Ms.vo()) && void 0 !== ss ? ss : 0;
-         if (qs !== this.fb.size) throw new Error(`The chunk store holds ${qs} slots for ${this.fb.size} arrays`)
+         const ts = null !== (ss = null === (Cs = this.OD) || void 0 === Cs ? void 0 : Cs.Fq()) && void 0 !== ss ? ss : 0;
+         if (ts !== this.hO.size) throw new Error(`The chunk store holds ${ts} slots for ${this.hO.size} arrays`)
```

#### 3995. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26839` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27444) · [Before (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26839)

```diff
-         return as()(new Uint16Array(this.volume), [this.size, this.size, this.size])
+         return os()(new Uint16Array(this.volume), [this.size, this.size, this.size])
```

#### 3996. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26842` → after: `L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27447) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26842)

```diff
-         if (!this.ZX) return null;
+         if (!this.OD) return null;
```

#### 3997. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26844` → after: `L27449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27449) · [Before (L26844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26844)

```diff
-           return Ms(this.ZX)
+           return Cs(this.OD)
```

#### 3998. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26848` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27453) · [Before (L26848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26848)

```diff
-           return this.mz(new Error(`The wasm chunk store failed ${ss} (${Ms}), so chunks are plain arrays from now on`)), null
+           return this.Rx(new Error(`The wasm chunk store failed ${ss} (${Cs}), so chunks are plain arrays from now on`)), null
```

#### 3999. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26854` → after: `L27459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27459) · [Before (L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26854)

```diff
-           }] of this.fb) Ms.data = new Uint16Array(ss, qs, this.volume)
+           }] of this.hO) Cs.data = new Uint16Array(ss, ts, this.volume)
```

#### 4000. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26857-L26858` → after: `L27462-L27463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27462-L27463) · [Before (L26857-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26857-L26858)

```diff
-         if (!this.ZX) return;
-         this.ZX = null;
+         if (!this.OD) return;
+         this.OD = null;
```

#### 4001. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26862-L26863` → after: `L27467-L27468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27467-L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27467-L27468) · [Before (L26862-L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26862-L26863)

```diff
-           }] of this.fb) Ms.data = new Uint16Array(ss, qs, this.volume).slice();
-         this.fb.clear();
+           }] of this.hO) Cs.data = new Uint16Array(ss, ts, this.volume).slice();
+         this.hO.clear();
```

#### 4002. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26868` → after: `L27473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27473) · [Before (L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26868)

```diff
-   40490: (ss, Ms, qs) => {
+   40537: (ss, Cs, ts) => {
```

#### 4003. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26873` → after: `L27478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27478) · [Before (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26873)

```diff
-       b: () => Ps
+       d: () => ks
```

#### 4004. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26876` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27481) · [Before (L26876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26876)

```diff
-   41405: (ss, Ms, qs) => {
+   41462: (ss, Cs, ts) => {
```

#### 4005. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26878-L26880` → after: `L27483-L27485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27483-L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27483-L27485) · [Before (L26878-L26880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26878-L26880)

```diff
-       e: () => Bs,
-       f: () => os,
-       h: () => ds
+       d: () => fs,
+       h: () => qs,
+       k: () => Ds
```

#### 4006. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26882-L26885` → after: `L27487-L27490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27487-L27490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27487-L27490) · [Before (L26882-L26885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26882-L26885)

```diff
-     var Ps = qs(40505),
-       as = qs(4575),
-       Ys = qs(40348),
-       bs = qs(4567);
+     var ks = ts(40551),
+       os = ts(4650),
+       Es = ts(40407),
+       Ps = ts(4647);
```

#### 4007. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26891` → after: `L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27496) · [Before (L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26891)

```diff
-         levels: (0, as.q)(),
+         levels: (0, os.u)(),
```

#### 4008. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26909-L26911` → after: `L27514-L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27514-L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27514-L27516) · [Before (L26909-L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26909-L26911)

```diff
-       Ms.frame = (0, Ys.n)();
-       const as = (0, bs.r)();
-       Ms.version === as && Ms.x === qs[0] && Ms.y === qs[1] && Ms.z === qs[2] || (Ms.levels.set((0, Ps.i)(ss, qs)), Ms.x = qs[0], Ms.y = qs[1], Ms.z = qs[2], Ms.version = as)
+       Cs.frame = (0, Es.t)();
+       const os = (0, Ps.o)();
+       Cs.version === os && Cs.x === ts[0] && Cs.y === ts[1] && Cs.z === ts[2] || (Cs.levels.set((0, ks.h)(ss, ts)), Cs.x = ts[0], Cs.y = ts[1], Cs.z = ts[2], Cs.version = os)
```

#### 4009. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26916` → after: `L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27521) · [Before (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26916)

```diff
-       return qs.frame !== (0, Ys.n)() && Xs(ss, qs, ss.pE.wG(Ms)), qs.levels
+       return ts.frame !== (0, Es.t)() && xs(ss, ts, ss.jF.cV(Cs)), ts.levels
```

#### 4010. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26921` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27526) · [Before (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26921)

```diff
-       if (qs.frame !== (0, Ys.n)()) {
+       if (ts.frame !== (0, Es.t)()) {
```

#### 4011. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26923-L26925` → after: `L27528-L27530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27528-L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27528-L27530) · [Before (L26923-L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26923-L26925)

```diff
-         const as = ss.pE.wG(Ms),
-           Ys = null === (Ps = ss.pE.Ras(Ms)) || void 0 === Ps ? void 0 : Ps.offset;
-         Ys ? (vs[0] = as[0] + Ys[0], vs[1] = as[1] + Ys[1], vs[2] = as[2] + Ys[2], Xs(ss, qs, vs)) : Xs(ss, qs, as)
+         const os = ss.jF.cV(Cs),
+           Es = null === (ks = ss.jF.OEs(Cs)) || void 0 === ks ? void 0 : ks.offset;
+         Es ? (zs[0] = os[0] + Es[0], zs[1] = os[1] + Es[1], zs[2] = os[2] + Es[2], xs(ss, ts, zs)) : xs(ss, ts, os)
```

#### 4012. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26934` → after: `L27539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27539) · [Before (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26934)

```diff
-   40505: (ss, Ms, qs) => {
+   40551: (ss, Cs, ts) => {
```

#### 4013. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26936-L26939` → after: `L27541-L27544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27541-L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27541-L27544) · [Before (L26936-L26939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26936-L26939)

```diff
-       e: () => vs,
-       g: () => ps,
-       i: () => cs,
-       k: () => Hs,
+       b: () => zs,
+       f: () => Gs,
+       h: () => ls,
+       i: () => as,
```

#### 4014. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26941` → after: `L27546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27546) · [Before (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26941)

```diff
-       o: () => Ks
+       m: () => Fs
```

#### 4015. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26943-L26948` → after: `L27548-L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27548-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27548-L27553) · [Before (L26943-L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26943-L26948)

```diff
-     var Ps = qs(462),
-       as = qs.n(Ps),
-       Ys = qs(4575),
-       bs = qs(40063),
-       gs = qs(40325);
-     const vs = (0, Ys.q)().fill(1);
+     var ks = ts(416),
+       os = ts.n(ks),
+       Es = ts(4650),
+       Ps = ts(40163),
+       Os = ts(40382);
+     const zs = (0, Es.u)().fill(1);
```

#### 4016. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26953-L26964` → after: `L27558-L27569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27558-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27558-L27569) · [Before (L26953-L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26953-L26964)

```diff
-     const zs = (0, Ys.s)(),
-       Xs = (0, Ys.s)(),
-       ds = (0, Ys.s)(),
-       os = (0, Ys.s)(),
-       Bs = (0, Ys.s)(),
-       Os = (0, Ys.s)(),
-       is = (0, Ys.s)(),
-       Ds = (0, Ys.s)(),
-       ts = as().create(),
-       Gs = as().create(),
-       Zs = as().create(),
-       Us = (0, Ys.q)();
+     const ps = (0, Es.w)(),
+       xs = (0, Es.w)(),
+       Ds = (0, Es.w)(),
+       qs = (0, Es.w)(),
+       fs = (0, Es.w)(),
+       Hs = (0, Es.w)(),
+       Ts = (0, Es.w)(),
+       Ms = (0, Es.w)(),
+       ws = os().create(),
+       Xs = os().create(),
+       As = os().create(),
+       Ss = (0, Es.u)();
```

#### 4017. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26966-L26971` → after: `L27571-L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27571-L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27571-L27576) · [Before (L26966-L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26966-L26971)

```diff
-     function Qs(ss, Ms, qs, Ps, as) {
-       const bs = ss.mds(Ms, qs, Ps);
-       if (!bs || !bs.SB) return as[0] = 0, as[1] = 0, as[2] = 0, as[3] = 15, as;
-       const gs = ss.gX,
-         vs = ss.uds(Ms) * gs * gs + ss.uds(qs) * gs + ss.uds(Ps);
-       return (0, Ys.D)(bs.SB, bs.nB, vs, as), as
+     function us(ss, Cs, ts, ks, os) {
+       const Ps = ss.wqs(Cs, ts, ks);
+       if (!Ps || !Ps.Qf) return os[0] = 0, os[1] = 0, os[2] = 0, os[3] = 15, os;
+       const Os = ss.Qx,
+         zs = ss.qqs(Cs) * Os * Os + ss.qqs(ts) * Os + ss.qqs(ks);
+       return (0, Es.G)(Ps.Qf, Ps.df, zs, os), os
```

#### 4018. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26979` → after: `L27584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27584) · [Before (L26979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26979)

```diff
-       return ss <= 0 ? Ms : Ms <= 0 ? ss : ss + (Ms - ss) * qs
+       return ss <= 0 ? Cs : Cs <= 0 ? ss : ss + (Cs - ss) * ts
```

#### 4019. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26984-L26985` → after: `L27589-L27590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27589-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27589-L27590) · [Before (L26984-L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26984-L26985)

```diff
-         ZX: qs
-       } = ss, Ps = Ms[0], as = Ms[1], Ys = Ms[2], bs = Math.floor(Ps), gs = Math.floor(as), vs = Math.floor(Ys), Fs = Ps - bs, ts = as - gs, Gs = Ys - vs;
+         OD: ts
+       } = ss, ks = Cs[0], os = Cs[1], Es = Cs[2], Ps = Math.floor(ks), Os = Math.floor(os), zs = Math.floor(Es), hs = ks - Ps, ws = os - Os, Xs = Es - zs;
```

#### 4020. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L26992-L26993` → after: `L27598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27598) · [Before (L26992-L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L26992-L26993)

```diff
-         Ks = Es(Ss, ps, ts),
-         ns = Es(Hs, Ks, Gs),
+         Bs = vs(as, Fs, Xs),
```

#### 4021. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27020` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27625) · [Before (L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27020)

```diff
-         ZX: Ys
+         OD: Es
```

#### 4022. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27026` → after: `L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27631) · [Before (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27026)

```diff
-             OX: bs
+             CD: Ps
```

#### 4023. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27032-L27038` → after: `L27637-L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27637-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27637-L27643) · [Before (L27032-L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27032-L27038)

```diff
-           let ds = null !== (Ps = bs.skyLightColourOverride) && void 0 !== Ps ? Ps : bs.skyLightColour,
-             os = null !== (Ys = bs.ambientLightColourOverride) && void 0 !== Ys ? Ys : bs.ambientLightColour;
-           bs.visionMinLightColour && (ds = as().max(Gs, ds, bs.visionMinLightColour), os = as().max(Zs, os, bs.visionMinLightColour));
-           const Bs = Math.max(vs, Fs, zs) * gs.d;
-           vs = Math.max(vs, Bs), Fs = Math.max(Fs, Bs), zs = Math.max(zs, Bs), vs = (0, gs.fb)(vs), Fs = (0, gs.fb)(Fs), zs = (0, gs.fb)(zs);
-           const Os = (0, gs.fb)(Xs);
-           as().lerp(qs, os, ds, Os), vs = (0, gs.q)(vs, os[0]), Fs = (0, gs.q)(Fs, os[1]), zs = (0, gs.q)(zs, os[2]), qs[0] = Math.max(vs, qs[0]), qs[1] = Math.max(Fs, qs[1]), qs[2] = Math.max(zs, qs[2])
+           let Ds = null !== (ks = Ps.skyLightColourOverride) && void 0 !== ks ? ks : Ps.skyLightColour,
+             qs = null !== (Es = Ps.ambientLightColourOverride) && void 0 !== Es ? Es : Ps.ambientLightColour;
+           Ps.visionMinLightColour && (Ds = os().max(Xs, Ds, Ps.visionMinLightColour), qs = os().max(As, qs, Ps.visionMinLightColour));
+           const fs = Math.max(zs, hs, ps) * Os.h;
+           zs = Math.max(zs, fs), hs = Math.max(hs, fs), ps = Math.max(ps, fs), zs = (0, Os.yb)(zs), hs = (0, Os.yb)(hs), ps = (0, Os.yb)(ps);
+           const Hs = (0, Os.yb)(xs);
+           os().lerp(ts, qs, Ds, Hs), zs = (0, Os.t)(zs, qs[0]), hs = (0, Os.t)(hs, qs[1]), ps = (0, Os.t)(ps, qs[2]), ts[0] = Math.max(zs, ts[0]), ts[1] = Math.max(hs, ts[1]), ts[2] = Math.max(ps, ts[2])
```

#### 4024. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27042` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27647) · [Before (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27042)

```diff
-     function ps(ss, Ms, qs, Ps, as) {
+     function Gs(ss, Cs, ts, ks, os) {
```

#### 4025. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27044-L27045` → after: `L27649-L27650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27649-L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27649-L27650) · [Before (L27044-L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27044-L27045)

```diff
-       if (ss.OX.uO) {
-         const Ms = Ss(ss, qs, Ps, as);
+       if (ss.CD.hT) {
+         const Cs = Vs(ss, ts, ks, os);
```

#### 4026. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27054` → after: `L27659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27659) · [Before (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27054)

```diff
-     function Hs(ss) {
+     function as(ss) {
```

#### 4027. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27065` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27670) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27065)

```diff
-         as = Ms[2],
+         os = Cs[2],
```

#### 4028. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27067-L27068` → after: `L27672-L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27672-L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27672-L27673) · [Before (L27067-L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27067-L27068)

```diff
-         bs = ss.Gw.aLightLevels;
-       bs && (0, gs.R)(bs.x, bs.y, bs.z, bs.w, Ms) && bs.BPs(qs, Ps, as, Ys)
+         Ps = ss.E_.aLightLevels;
+       Ps && (0, Os.Z)(Ps.x, Ps.y, Ps.z, Ps.w, Cs) && Ps.Bks(ts, ks, os, Es)
```

#### 4029. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27071` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27676) · [Before (L27071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27071)

```diff
-   40341: (ss, Ms, qs) => {
+   40400: (ss, Cs, ts) => {
```

#### 4030. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27073-L27076` → after: `L27678-L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27678-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27678-L27681) · [Before (L27073-L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27073-L27076)

```diff
-       c: () => as,
-       g: () => vs,
-       h: () => bs,
-       i: () => gs
+       c: () => os,
+       d: () => zs,
+       g: () => Ps,
+       k: () => Os
```

#### 4031. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27078` → after: `L27683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27683) · [Before (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27078)

```diff
-     var Ps = qs(40248);
+     var ks = ts(40317);
```

#### 4032. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27080` → after: `L27685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27685) · [Before (L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27080)

```diff
-     function as(ss, Ms) {
+     function os(ss, Cs) {
```

#### 4033. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27095` → after: `L27700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27700) · [Before (L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27095)

```diff
-       for (const Ms of Ys) Ms.isFrozen && (Ms.checkReadyOnlyOnce = !1, (0, Ps.gb)(Ms, !1), ss.push(Ms)), (0, Ps.N)(Ms);
+       for (const Cs of Es) Cs.isFrozen && (Cs.checkReadyOnlyOnce = !1, (0, ks.nb)(Cs, !1), ss.push(Cs)), (0, ks.S)(Cs);
```

#### 4034. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27098` → after: `L27703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27703) · [Before (L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27098)

```diff
-           for (const Ms of ss) Ys.has(Ms) && (Ms.checkReadyOnlyOnce = !0, (0, Ps.gb)(Ms, !0))
+           for (const Cs of ss) Es.has(Cs) && (Cs.checkReadyOnlyOnce = !0, (0, ks.nb)(Cs, !0))
```

#### 4035. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27103` → after: `L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27708) · [Before (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27103)

```diff
-   40325: (ss, Ms, qs) => {
+   40382: (ss, Cs, ts) => {
```

#### 4036. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27105-L27108` → after: `L27710-L27713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27710-L27713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27710-L27713) · [Before (L27105-L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27105-L27108)

```diff
-       $: () => As,
-       B: () => Es,
-       E: () => cs,
-       H: () => Ls,
+       A: () => ns,
+       C: () => Gs,
+       D: () => vs,
+       F: () => ls,
```

#### 4037. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27112-L27114` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27716) · [Before (L27112-L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27112-L27114)

```diff
-       O: () => Is,
-       R: () => gs,
-       S: () => Ks,
+       Q: () => Zs,
```

#### 4038. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27119-L27126` → after: `L27720-L27726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27720-L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27720-L27726) · [Before (L27119-L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27119-L27126)

```diff
-       b: () => fs,
-       bb: () => Ns,
-       d: () => zs,
-       eb: () => Ys,
-       f: () => ls,
-       fb: () => vs,
-       j: () => Ts,
-       k: () => Ss,
+       ab: () => Fs,
+       db: () => Bs,
+       e: () => ys,
+       gb: () => Qs,
+       h: () => ps,
+       i: () => gs,
+       kb: () => rs,
```

#### 4039. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27128-L27129` → after: `L27728-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27728-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27728-L27730) · [Before (L27128-L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27128-L27129)

```diff
-       q: () => ds,
-       r: () => us,
+       nb: () => is,
+       p: () => Vs,
+       pb: () => Us,
```

#### 4040. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27131` → after: `L27732-L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27732-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27732-L27733) · [Before (L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27131)

```diff
-       u: () => Us,
+       t: () => Ds,
+       tb: () => Is,
```

#### 4041. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27134` → after: `L27737-L27739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27737-L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27737-L27739) · [Before (L27134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27134)

```diff
-       z: () => ps
+       y: () => Ss,
+       yb: () => zs,
+       z: () => as
```

#### 4042. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27136` → after: `L27741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27741) · [Before (L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27136)

```diff
-     var Ps = qs(40215);
+     var ks = ts(40294);
```

#### 4043. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27138-L27139` → after: `L27743-L27744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27743-L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27743-L27744) · [Before (L27138-L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27138-L27139)

```diff
-     function as(ss, Ms, qs) {
-       return "vertex" === Ms ? (0, Ps.Wb)(ss, qs) : (0, Ps._)(ss, qs)
+     function os(ss, Cs, ts) {
+       return "vertex" === Cs ? (0, ks.Pb)(ss, ts) : (0, ks.T)(ss, ts)
```

#### 4044. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27145` → after: `L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27750) · [Before (L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27145)

```diff
-       return /[.e]/.test(Ms) ? Ms : `${Ms}.0`
+       return /[.e]/.test(Cs) ? Cs : `${Cs}.0`
```

#### 4045. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27149-L27150` → after: `L27754-L27755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27754-L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27754-L27755) · [Before (L27149-L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27149-L27150)

```diff
-     function gs(ss, Ms, qs, Ps, as) {
-       return Math.abs(ss - as[0]) >= bs || Math.abs(Ms - as[1]) >= bs || Math.abs(qs - as[2]) >= bs || Math.abs(Ps - as[3]) >= bs
+     function Os(ss, Cs, ts, ks, os) {
+       return Math.abs(ss - os[0]) >= Ps || Math.abs(Cs - os[1]) >= Ps || Math.abs(ts - os[2]) >= Ps || Math.abs(ks - os[3]) >= Ps
```

#### 4046. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27159` → after: `L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27764) · [Before (L27159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27159)

```diff
-       return `{\n        ${(0,Ps.G)(ss,Ms,"base",`${qs} / (3.0 - 2.0 * ${qs})`)}\n        ${(0,Ps.G)(ss,Ms,"dark","1.0 - base")}\n        ${qs} = 1.0 - dark * dark * dark;\n    }`
+       return `{\n        ${(0,ks.D)(ss,Cs,"base",`${ts} / (3.0 - 2.0 * ${ts})`)}\n        ${(0,ks.D)(ss,Cs,"dark","1.0 - base")}\n        ${ts} = 1.0 - dark * dark * dark;\n    }`
```

#### 4047. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27165-L27166` → after: `L27770-L27771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27770-L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27770-L27771) · [Before (L27165-L27166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27165-L27166)

```diff
-       const as = Ys(zs);
-       return `max(${Ms}, ${(0,Ps.p)(ss,"vec3",`(${qs}) * ${as}`)})`
+       const os = Es(ps);
+       return `max(${Cs}, ${(0,ks.q)(ss,"vec3",`(${ts}) * ${os}`)})`
```

#### 4048. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27174-L27175` → after: `L27779-L27780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27779-L27780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27779-L27780) · [Before (L27174-L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27174-L27175)

```diff
-       const qs = (0, Ps.Jb)(ss, "uAmbientLightColour");
-       return `${qs} + (${Ms}) * (1.0 - ${qs})`
+       const ts = (0, ks.Db)(ss, "uAmbientLightColour");
+       return `${ts} + (${Cs}) * (1.0 - ${ts})`
```

#### 4049. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27183` → after: `L27788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27788) · [Before (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27183)

```diff
-       return Zs(ss, `heldLight = ${os(ss,"heldLight")};\n                ${Ms} = max(${Ms}, heldLight);`)
+       return As(ss, `heldLight = ${qs(ss,"heldLight")};\n                ${Cs} = max(${Cs}, heldLight);`)
```

#### 4050. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27187` → after: `L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27792) · [Before (L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27187)

```diff
-       return Zs(ss, `${qs} = heldLight;\n                heldLight = ${os(ss,"heldLight")};\n                ${Ms} = max(${Ms}, heldLight);`)
+       return As(ss, `${ts} = heldLight;\n                heldLight = ${qs(ss,"heldLight")};\n                ${Cs} = max(${Cs}, heldLight);`)
```

#### 4051. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27191-L27195` → after: `L27796-L27800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27796-L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27796-L27800) · [Before (L27191-L27195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27191-L27195)

```diff
-       const qs = (0, Ps.Jb)(ss, "uHeldLightColour"),
-         as = (0, Ps.Jb)(ss, "uHeldLightPos"),
-         bs = (0, Ps._)(ss, "vPositionW"),
-         gs = (0, Ps.K)(ss);
-       return `{\n        ${(0,Ps.G)(ss,"float","maxComponent",`max(${qs}.r, max(${qs}.g, ${qs}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,Ps.G)(ss,"float","coneCos",`${as}.w`)}\n            ${(0,Ps.G)(ss,"float","rangeOverride",`${qs}.a`)}\n\n            ${(0,Ps. … [truncated]
+       const ts = (0, ks.Db)(ss, "uHeldLightColour"),
+         os = (0, ks.Db)(ss, "uHeldLightPos"),
+         Ps = (0, ks.T)(ss, "vPositionW"),
+         Os = (0, ks.G)(ss);
+       return `{\n        ${(0,ks.D)(ss,"float","maxComponent",`max(${ts}.r, max(${ts}.g, ${ts}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,ks.D)(ss,"float","coneCos",`${os}.w`)}\n            ${(0,ks.D)(ss,"float","rangeOverride",`${ts}.a`)}\n\n            ${(0,ks. … [truncated]
```

#### 4052. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27199` → after: `L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27804) · [Before (L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27199)

```diff
-       return (0, Ps.db)(ss) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
+       return (0, ks.$)(ss) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
```

#### 4053. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27203` → after: `L27808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27808) · [Before (L27203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27203)

```diff
-       return (0, Ps.db)(ss) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, ks.$)(ss) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 4054. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27216` → after: `L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27821) · [Before (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27216)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,Ps.Nb)(ss,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,ks.Hb)(ss,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 4055. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27220-L27222` → after: `L27825-L27827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27825-L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27825-L27827) · [Before (L27220-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27220-L27222)

```diff
-       const qs = (0, Ps.Wb)(ss, "vNormalW"),
-         as = (0, Ps.Jb)(ss, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,Ps.Wb)(ss,"vTerrainLambert")} = ${Ms>0?Array.from({length:Ms},((ss,Ms)=>`
+       const ts = (0, ks.Pb)(ss, "vNormalW"),
+         os = (0, ks.Db)(ss, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,ks.Pb)(ss,"vTerrainLambert")} = ${Cs>0?Array.from({length:Cs},((ss,Cs)=>`
```

#### 4056. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27226` → after: `L27831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27831) · [Before (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27226)

```diff
-         as
+         os
```

#### 4057. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27230` → after: `L27835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27835) · [Before (L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27230)

```diff
-         as
+         os
```

#### 4058. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27241-L27244` → after: `L27846-L27849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27846-L27849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27846-L27849) · [Before (L27241-L27244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27241-L27244)

```diff
-       const Ms = (0, Ps.Wb)(ss, "vTerrainLambert"),
-         qs = `abs(${(0,Ps.Jb)(ss,"uUnshadedLayers")} - ${(0,Ps.p)(ss,"vec4","atlasIdxIn")})`,
-         as = (0, Ps.p)(ss, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Ms} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,Ps.O)(ss,`any(lessThan(${qs}, ${as}))`,`any(${qs} < ${as})`)}) {\n            ${Ms} = 1.0;\n        }\ … [truncated]
+       const Cs = (0, ks.Pb)(ss, "vTerrainLambert"),
+         ts = `abs(${(0,ks.Db)(ss,"uUnshadedLayers")} - ${(0,ks.q)(ss,"vec4","atlasIdxIn")})`,
+         os = (0, ks.q)(ss, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Cs} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,ks.J)(ss,`any(lessThan(${ts}, ${os}))`,`any(${ts} < ${os})`)}) {\n            ${Cs} = 1.0;\n        }\ … [truncated]
```

#### 4059. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27247-L27248` → after: `L27852-L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27852-L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27852-L27853) · [Before (L27247-L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27247-L27248)

```diff
-     function Hs(ss) {
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,Ps.p)(ss,"vec3",(0,Ps._)(ss,"vTerrainLambert"))};\n    #endif\n`
+     function as(ss) {
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,ks.q)(ss,"vec3",(0,ks.T)(ss,"vTerrainLambert"))};\n    #endif\n`
```

#### 4060. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27252-L27254` → after: `L27857-L27859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27857-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27857-L27859) · [Before (L27252-L27254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27252-L27254)

```diff
-       const Ms = (0, Ps.i)(ss, "aPackedLightLevels", "float", "highp"),
-         qs = (0, Ps.Nb)(ss, "vLightLevels", "vec4", "mediump");
-       return (0, Ps.db)(ss) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Ms}\n    #endif\n    ${qs}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Ms}\n    ${qs}\n    #en … [truncated]
+       const Cs = (0, ks.h)(ss, "aPackedLightLevels", "float", "highp"),
+         ts = (0, ks.Hb)(ss, "vLightLevels", "vec4", "mediump");
+       return (0, ks.$)(ss) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Cs}\n    #endif\n    ${ts}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Cs}\n    ${ts}\n    #end … [truncated]
```

#### 4061. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27260-L27261` → after: `L27865-L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27865-L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27865-L27866) · [Before (L27260-L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27260-L27261)

```diff
-             const as = 1 === qs ? Ms : `floor(${Ms} / ${Ys(qs)})`;
-             return `${(0,Ps.gb)(ss,as,"16.0")} / 15.0`
+             const os = 1 === ts ? Cs : `floor(${Cs} / ${Es(ts)})`;
+             return `${(0,ks.cb)(ss,os,"16.0")} / 15.0`
```

#### 4062. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27263` → after: `L27868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27868) · [Before (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27263)

```diff
-           return `{\n        ${(0,Ps.G)(ss,"vec4","lightLevels",(0,Ps.p)(ss,"vec4",qs(1),qs(16),qs(256),`floor(${Ms} / 4096.0) / 15.0`))}\n\n        ${(0,Ps.G)(ss,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,Ps.G)(ss,"vec3","block … [truncated]
+           return `{\n        ${(0,ks.D)(ss,"vec4","lightLevels",(0,ks.q)(ss,"vec4",ts(1),ts(16),ts(256),`floor(${Cs} / 4096.0) / 15.0`))}\n\n        ${(0,ks.D)(ss,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,ks.D)(ss,"vec3","block … [truncated]
```

#### 4063. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27265-L27266` → after: `L27870-L27871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27870-L27871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27870-L27871) · [Before (L27265-L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27265-L27266)

```diff
-         qs = (0, Ps.Vb)(ss, "aPackedLightLevels");
-       return (0, Ps.db)(ss) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Ms(`f32(${qs} & 0xffffu)`)}\n    #else\n    ${Ms(qs)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Ms(qs)}\n    #endif\n`
+         ts = (0, ks.Nb)(ss, "aPackedLightLevels");
+       return (0, ks.$)(ss) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Cs(`f32(${ts} & 0xffffu)`)}\n    #else\n    ${Cs(ts)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Cs(ts)}\n    #endif\n`
```

#### 4064. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27270` → after: `L27875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27875) · [Before (L27270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27270)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Ps.Nb)(ss,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,ks.Hb)(ss,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 4065. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27274` → after: `L27879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27879) · [Before (L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27274)

```diff
-       return (0, Ps.kb)(ss, "color", Ms)
+       return (0, ks.db)(ss, "color", Cs)
```

#### 4066. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27278` → after: `L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27883) · [Before (L27278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27278)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,Ps.G)(ss,"vec4","lightLevels",(0,Ps._)(ss,"vLightLevels"))}\n        ${Fs(ss,"vec4","lightLevels")}\n        ${(0,Ps.G)(ss,"vec3","blockLightContrib",os(ss,"lightLevels.rgb"))}\n        ${(0,Ps.G)(ss,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,ks.D)(ss,"vec4","lightLevels",(0,ks.T)(ss,"vLightLevels"))}\n        ${hs(ss,"vec4","lightLevels")}\n        ${(0,ks.D)(ss,"vec3","blockLightContrib",qs(ss,"lightLevels.rgb"))}\n        ${(0,ks.D)(ss,"vec3","skyLightC … [truncated]
```

#### 4067. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27282` → after: `L27887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27887) · [Before (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27282)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,Ps.G)(ss,"vec3","lightResult",`${(0,Ps._)(ss,"vLightAndOpacity")}.xyz`)}\n        ${ts(ss,"lightResult")}\n        ${ks(ss,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,ks.D)(ss,"vec3","lightResult",`${(0,ks.T)(ss,"vLightAndOpacity")}.xyz`)}\n        ${ws(ss,"lightResult")}\n        ${cs(ss,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 4068. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27288` → after: `L27893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27893) · [Before (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27288)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Ps.G)(ss,"vec4",Ts,(0,Ps._)(ss,"vLightLevels"))}\n    ${Fs(ss,"vec4",Ts)}\n    ${(0,Ps.G)(ss,"vec3",ls,(0,Ps.p)(ss,"vec3","0.0"))}\n    {\n        ${(0,Ps.G)(ss,"vec3","blockLightContrib",os(ss,`${Ts}.rgb`))}\n        ${(0,Ps.G) … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,ks.D)(ss,"vec4",Ls,(0,ks.T)(ss,"vLightLevels"))}\n    ${hs(ss,"vec4",Ls)}\n    ${(0,ks.D)(ss,"vec3",gs,(0,ks.q)(ss,"vec3","0.0"))}\n    {\n        ${(0,ks.D)(ss,"vec3","blockLightContrib",qs(ss,`${Ls}.rgb`))}\n        ${(0,ks.D) … [truncated]
```

#### 4069. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27293` → after: `L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27898) · [Before (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27293)

```diff
-       return `${(0,Ps.G)(ss,"float","maxComponent",`max(${Ms}.r, max(${Ms}.g, ${Ms}.b))`)}\n        ${(0,Ps.G)(ss,"vec4","lightLevels",(0,Ps.p)(ss,"vec4",Xs(ss,`${Ms}.rgb`,"maxComponent"),`${Ms}.w`))}\n        ${Fs(ss,"vec4","lightLevels")}`
+       return `${(0,ks.D)(ss,"float","maxComponent",`max(${Cs}.r, max(${Cs}.g, ${Cs}.b))`)}\n        ${(0,ks.D)(ss,"vec4","lightLevels",(0,ks.q)(ss,"vec4",xs(ss,`${Cs}.rgb`,"maxComponent"),`${Cs}.w`))}\n        ${hs(ss,"vec4","lightLevels")}`
```

#### 4070. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27297` → after: `L27902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27902) · [Before (L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27297)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Rs(ss,Ms)}\n        ${(0,Ps.Wb)(ss,fs)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Ws(ss,Cs)}\n        ${(0,ks.Pb)(ss,ys)} = lightLevels;\n    }\n    #endif\n`
```

#### 4071. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27301` → after: `L27906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27906) · [Before (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27301)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,Ps.G)(ss,"vec4",Ts,(0,Ps._)(ss,fs))}\n    ${(0,Ps.G)(ss,"vec3",ls,(0,Ps.p)(ss,"vec3","0.0"))}\n    {\n        ${(0,Ps.G)(ss,"vec3","lightResult",`${(0,Ps._)(ss,"vLightAndOpacity")}.xyz`)}\n        ${Gs(s … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,ks.D)(ss,"vec4",Ls,(0,ks.T)(ss,ys))}\n    ${(0,ks.D)(ss,"vec3",gs,(0,ks.q)(ss,"vec3","0.0"))}\n    {\n        ${(0,ks.D)(ss,"vec3","lightResult",`${(0,ks.T)(ss,"vLightAndOpacity")}.xyz`)}\n        ${Xs(s … [truncated]
```

#### 4072. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27305` → after: `L27910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27910) · [Before (L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27305)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,Ps.Nb)(ss,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,ks.Hb)(ss,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 4073. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27309-L27311` → after: `L27914-L27916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27914-L27916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27914-L27916) · [Before (L27309-L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27309-L27311)

```diff
-       const qs = as(ss, Ms, "vTintAndOpacity"),
-         Ps = as(ss, Ms, "vLightAndOpacity");
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${qs}.a\n    #else\n        ${es(ss)}\n        #define BLOXD_OPACITY ${Ps}.w\n    #endif\n`
+       const ts = os(ss, Cs, "vTintAndOpacity"),
+         ks = os(ss, Cs, "vLightAndOpacity");
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${ts}.a\n    #else\n        ${Zs(ss)}\n        #define BLOXD_OPACITY ${ks}.w\n    #endif\n`
```

#### 4074. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27315` → after: `L27920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27920) · [Before (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27315)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,Ps.Nb)(ss,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,ks.Hb)(ss,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 4075. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27319-L27320` → after: `L27924-L27925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27924-L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27924-L27925) · [Before (L27319-L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27319-L27320)

```diff
-       const Ms = `\n            ${(0,Ps.G)(ss,"vec2","pos",`floor(${(0,Ps.gb)(ss,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,Ps.B)(ss,"float","bayerDither",[{name:"position",type:"vec2"}],Ms)}\n    #endif\n`
+       const Cs = `\n            ${(0,ks.D)(ss,"vec2","pos",`floor(${(0,ks.cb)(ss,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,ks.y)(ss,"float","bayerDither",[{name:"position",type:"vec2"}],Cs)}\n    #endif\n`
```

#### 4076. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27323` → after: `L27928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27928) · [Before (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27323)

```diff
-   40348: (ss, Ms, qs) => {
+   40407: (ss, Cs, ts) => {
```

#### 4077. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27326-L27328` → after: `L27933-L27935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27933-L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27933-L27935) · [Before (L27326-L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27326-L27328)

```diff
-       b: () => gs,
-       e: () => as,
-       g: () => Ds,
+       F: () => us,
+       e: () => Os,
+       h: () => os,
```

#### 4078. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27331-L27336` → after: `L27938-L27941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27938-L27941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27938-L27941) · [Before (L27331-L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27331-L27336)

```diff
-       n: () => is,
-       o: () => Gs,
-       r: () => os,
-       s: () => zs,
-       w: () => ds,
-       y: () => Us
+       p: () => Hs,
+       t: () => Ts,
+       u: () => Xs,
+       w: () => qs
```

#### 4079. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27338-L27339` → after: `L27943-L27944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R27943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L27943-L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L27943-L27944) · [Before (L27338-L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27338-L27339)

```diff
-     var Ps = qs(40354);
-     const as = [{
+     var ks = ts(40409);
+     const os = [{
```

#### 4080. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27410` → after: `L28015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28015) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27410)

```diff
-       for (let qs = 0; qs < ss.lightCount * Ps.d; qs += Ps.d) Ms += ss.lights[qs + Ps.j.kind] === Ps.g.directional ? 1 : 0;
+       for (let ts = 0; ts < ss.lightCount * ks.d; ts += ks.d) Cs += ss.lights[ts + ks.l.kind] === ks.h.directional ? 1 : 0;
```

#### 4081. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27417-L27418` → after: `L28022-L28023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28022-L28023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28022-L28023) · [Before (L27417-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27417-L27418)

```diff
-         lights: as
-       } = ss, Ys = Ps.j;
+         lights: os
+       } = ss, Es = ks.l;
```

#### 4082. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27421-L27424` → after: `L28026-L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28026-L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28026-L28029) · [Before (L27421-L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27421-L27424)

```diff
-         if (as[gs + Ys.kind] !== Ps.g.directional) continue;
-         const ss = as[gs + Ys.vector],
-           Ms = as[gs + Ys.vector + 1],
-           vs = as[gs + Ys.vector + 2],
+         if (os[Os + Es.kind] !== ks.h.directional) continue;
+         const ss = os[Os + Es.vector],
+           Cs = os[Os + Es.vector + 1],
+           zs = os[Os + Es.vector + 2],
```

#### 4083. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27426-L27427` → after: `L28031-L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28031-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28031-L28032) · [Before (L27426-L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27426-L27427)

```diff
-           zs = Fs > 0 ? -1 / Fs : 0;
-         qs[bs] = ss * zs, qs[bs + 1] = Ms * zs, qs[bs + 2] = vs * zs, qs[bs + 3] = as[gs + Ys.diffuse], bs += 4
+           ps = hs > 0 ? -1 / hs : 0;
+         ts[Ps] = ss * ps, ts[Ps + 1] = Cs * ps, ts[Ps + 2] = zs * ps, ts[Ps + 3] = os[Os + Es.diffuse], Ps += 4
```

#### 4084. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27441` → after: `L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28046) · [Before (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27441)

```diff
-         this.OX = ss, this.dedup = new Ys
+         this.CD = ss, this.dedup = new Es
```

#### 4085. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27444` → after: `L28049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28049) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27444)

```diff
-         this.OX.uO && this.dedup.shouldWrite(ss) && function(ss, Ms) {
+         this.CD.hT && this.dedup.shouldWrite(ss) && function(ss, Cs) {
```

#### 4086. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27447` → after: `L28052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28052) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27447)

```diff
-         }(ss, this.OX)
+         }(ss, this.CD)
```

#### 4087. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27454` → after: `L28059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28059) · [Before (L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27454)

```diff
-       return Ms || (Ms = new bs(new Float32Array(17)), ts.set(ss, Ms)), Ms.due() && (Us(ss, Ms.values), Ms.values[16] = ss.uO ? 1 : 0, Ms.settle()), Ms.version
+       return Cs || (Cs = new Ps(new Float32Array(17)), ws.set(ss, Cs)), Cs.due() && (Ss(ss, Cs.values), Cs.values[16] = ss.hT ? 1 : 0, Cs.settle()), Cs.version
```

#### 4088. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27459` → after: `L28064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28064) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27459)

```diff
-       Ms[0] = ss.Wzs[0], Ms[1] = ss.Wzs[1], Ms[2] = ss.Wzs[2], Ms[3] = ss.kXs, Ms[4] = ss.Ezs[0], Ms[5] = ss.Ezs[1], Ms[6] = ss.Ezs[2], Ms[7] = ss.nXs, Qs(ss, Ms, 8, Ms, 12)
+       Cs[0] = ss.Yps[0], Cs[1] = ss.Yps[1], Cs[2] = ss.Yps[2], Cs[3] = ss.EDs, Cs[4] = ss.Nps[0], Cs[5] = ss.Nps[1], Cs[6] = ss.Nps[2], Cs[7] = ss.kDs, us(ss, Cs, 8, Cs, 12)
```

#### 4089. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27462` → after: `L28067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28067) · [Before (L27462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27462)

```diff
-     function Qs(ss, Ms, qs, Ps, as) {
+     function us(ss, Cs, ts, ks, os) {
```

#### 4090. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27464-L27465` → after: `L28069-L28070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28069-L28070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28069-L28070) · [Before (L27464-L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27464-L27465)

```diff
-       const gs = null !== (Ys = ss.skyLightColourOverride) && void 0 !== Ys ? Ys : ss.skyLightColour,
-         vs = null !== (bs = ss.ambientLightColourOverride) && void 0 !== bs ? bs : ss.ambientLightColour,
+       const Os = null !== (Es = ss.skyLightColourOverride) && void 0 !== Es ? Es : ss.skyLightColour,
+         zs = null !== (Ps = ss.ambientLightColourOverride) && void 0 !== Ps ? Ps : ss.ambientLightColour,
```

#### 4091. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27469` → after: `L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28074) · [Before (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27469)

```diff
-         Ms[qs + zs] = Math.max(gs[zs], ss), Ps[as + zs] = Math.max(vs[zs], ss)
+         Cs[ts + ps] = Math.max(Os[ps], ss), ks[os + ps] = Math.max(zs[ps], ss)
```

#### 4092. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27473` → after: `L28078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28078) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27473)

```diff
-   40207: (ss, Ms, qs) => {
+   40287: (ss, Cs, ts) => {
```

#### 4093. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27480` → after: `L28085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28085) · [Before (L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27480)

```diff
-       e: () => Ps
+       d: () => ks
```

#### 4094. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27483` → after: `L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28088) · [Before (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27483)

```diff
-   40309: (ss, Ms, qs) => {
+   40370: (ss, Cs, ts) => {
```

#### 4095. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27485` → after: `L28090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28090) · [Before (L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27485)

```diff
-       c: () => vs
+       e: () => zs
```

#### 4096. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27487-L27488` → after: `L28092-L28093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28092-L28093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28092-L28093) · [Before (L27487-L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27487-L27488)

```diff
-     var Ps = qs(40215);
-     const as = new Map([
+     var ks = ts(40294);
+     const os = new Map([
```

#### 4097. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27509` → after: `L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28114) · [Before (L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27509)

```diff
-           const Ms = as.get(bs(ss));
+           const Cs = os.get(Ps(ss));
```

#### 4098. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27514` → after: `L28119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28119) · [Before (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27514)

```diff
-         const gs = (0, Ps.db)(Ms) ? function(ss) {
+         const Os = (0, ks.$)(Cs) ? function(ss) {
```

#### 4099. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27516` → after: `L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28121) · [Before (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27516)

```diff
-           if (!Ys.has(Ms)) throw new Error(`Uniform type "${ss}" has no WGSL form - MaterialPluginManager would emit "${Ms}f"`);
+           if (!Es.has(Cs)) throw new Error(`Uniform type "${ss}" has no WGSL form - MaterialPluginManager would emit "${Cs}f"`);
```

#### 4100. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27528-L27530` → after: `L28133-L28135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28133-L28135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28133-L28135) · [Before (L27528-L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27528-L27530)

```diff
-       const as = gs(ss, qs);
-       if ((0, Ps.db)(qs)) return {
-         ubo: as
+       const os = Os(ss, ts);
+       if ((0, ks.$)(ts)) return {
+         ubo: os
```

#### 4101. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27535` → after: `L28140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28140) · [Before (L27535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27535)

```diff
-           return `uniform ${ss.type} ${ss.name}${Ms};`
+           return `uniform ${ss.type} ${ss.name}${Cs};`
```

#### 4102. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27540` → after: `L28145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28145) · [Before (L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27540)

```diff
-         if (Ms) throw new Error(`Fragment uniform "${Ms.name}" must not be highp`)
+         if (Cs) throw new Error(`Fragment uniform "${Cs.name}" must not be highp`)
```

#### 4103. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27543` → after: `L28148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28148) · [Before (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27543)

```diff
-         ubo: as,
+         ubo: os,
```

#### 4104. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27546` → after: `L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28151) · [Before (L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27546)

```diff
-         ubo: as,
+         ubo: os,
```

#### 4105. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27549` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28154) · [Before (L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27549)

```diff
-         ubo: as,
+         ubo: os,
```

#### 4106. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27555` → after: `L28160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28160) · [Before (L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27555)

```diff
-   40267: (ss, Ms, qs) => {
+   40335: (ss, Cs, ts) => {
```

#### 4107. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27559-L27560` → after: `L28165-L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28165-L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28165-L28166) · [Before (L27559-L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27559-L27560)

```diff
-       G: () => ps,
-       K: () => Qs,
+       F: () => Gs,
+       I: () => us,
```

#### 4108. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27562-L27566` → after: `L28168-L28169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28168-L28169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28168-L28169) · [Before (L27562-L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27562-L27566)

```diff
-       N: () => xs,
-       O: () => Zs,
-       P: () => Ks,
-       T: () => ns,
-       U: () => Ls,
+       Q: () => Ks,
+       S: () => As,
```

#### 4109. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27570-L27572` → after: `L28176-L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28176-L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28176-L28180) · [Before (L27570-L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27570-L27572)

```diff
-       m: () => Gs,
-       o: () => Ds,
-       r: () => ks,
+       j: () => Ms,
+       l: () => cs,
+       o: () => as,
+       p: () => fs,
+       q: () => Ts,
```

#### 4110. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27574-L27577` → after: `L28182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28182) · [Before (L27574-L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27574-L27577)

```diff
-       u: () => Bs,
-       x: () => is,
-       y: () => Os,
-       z: () => os
+       w: () => qs
```

#### 4111. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27579-L27590` → after: `L28184-L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28184-L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28184-L28195) · [Before (L27579-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27579-L27590)

```diff
-     var Ps = qs(40192),
-       as = qs(40063),
-       Ys = qs(40229),
-       bs = qs(40273),
-       gs = qs(40248),
-       vs = qs(40260),
-       Fs = qs(40253),
-       zs = qs(40251),
-       Xs = qs(40278);
- 
-     function ds(ss) {
-       const Ms = (0, gs.eb)(ss);
+     var ks = ts(40275),
+       os = ts(40163),
+       Es = ts(40304),
+       Ps = ts(40338),
+       Os = ts(40317),
+       zs = ts(40328),
+       hs = ts(40323),
+       ps = ts(40320),
+       xs = ts(40345);
+ 
+     function Ds(ss) {
+       const Cs = (0, Os.kb)(ss);
```

#### 4112. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27592` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28197) · [Before (L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27592)

```diff
-       const qs = new gs.o(ss.name);
+       const ts = new Os.p(ss.name);
```

#### 4113. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27594` → after: `L28199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28199) · [Before (L27594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27594)

```diff
-         for (const Ps of gs.h) {
+         for (const ks of Os.e) {
```

#### 4114. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27598` → after: `L28203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28203) · [Before (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27598)

```diff
-         for (const Ps of gs.m) ss[Ps] = Ms[Ps];
+         for (const ks of Os.l) ss[ks] = Cs[ks];
```

#### 4115. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27601-L27602` → after: `L28206-L28207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28206-L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28206-L28207) · [Before (L27601-L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27601-L27602)

```diff
-         if (qs) throw new Error(`${Ms.name} has textures adopt does not take`);
-         (0, gs.jb)(ss, "diffuseTexture", Ms.diffuseTexture ? os(Ms.diffuseTexture) : null), (0, gs.jb)(ss, "opacityTexture", Ms.opacityTexture ? os(Ms.opacityTexture) : null), (0, gs.jb)(ss, "emissiveTexture", Ms.emissiveTexture ? os(Ms.emissiveTexture) : null),
+         if (ts) throw new Error(`${Cs.name} has textures adopt does not take`);
+         (0, Os.ob)(ss, "diffuseTexture", Cs.diffuseTexture ? qs(Cs.diffuseTexture) : null), (0, Os.ob)(ss, "opacityTexture", Cs.opacityTexture ? qs(Cs.opacityTexture) : null), (0, Os.ob)(ss, "emissiveTexture", Cs.emissiveTexture ? qs(Cs.emissiveTexture) : null),
```

#### 4116. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27606-L27607` → after: `L28211-L28212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28211-L28212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28211-L28212) · [Before (L27606-L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27606-L27607)

```diff
-             const as = Ps.getClassName() === zs.c.className,
-               bs = as ? zs.c : (0, Ys.g)(Ps.name),
+             const os = ks.getClassName() === ps.d.className,
+               Ps = os ? ps.d : (0, Es.k)(ks.name),
```

#### 4117. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27609` → after: `L28214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28214) · [Before (L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27609)

```diff
-             if (!bs || as && gs) throw new Error(`${Ms.name}'s plugin ${Ps.name} has no model feature`);
+             if (!Ps || os && Os) throw new Error(`${Cs.name}'s plugin ${ks.name} has no model feature`);
```

#### 4118. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27619` → after: `L28224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28224) · [Before (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27619)

```diff
-       }(qs, ss), Hs(qs, ss), qs
+       }(ts, ss), as(ts, ss), ts
```

#### 4119. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27624` → after: `L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28229) · [Before (L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27624)

```diff
-       const Ps = (0, vs.Z)(ss);
+       const ks = (0, zs.W)(ss);
```

#### 4120. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27626-L27628` → after: `L28231-L28233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28231-L28233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28231-L28233) · [Before (L27626-L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27626-L27628)

```diff
-       const as = ss,
-         Ys = null !== (Ms = as.url) && void 0 !== Ms ? Ms : "",
-         bs = as._buffer,
+       const os = ss,
+         Es = null !== (Cs = os.url) && void 0 !== Cs ? Cs : "",
+         Ps = os._buffer,
```

#### 4121. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27632` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28237) · [Before (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27632)

```diff
-           data: ArrayBuffer.isView(bs) ? bs : null
+           data: ArrayBuffer.isView(Ps) ? Ps : null
```

#### 4122. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27637` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28242) · [Before (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27637)

```diff
-         Fs = new vs.n(ss.isCube ? "cube" : ss.is2DArray ? "2d-array" : "2d", gs, {
+         hs = new zs.k(ss.isCube ? "cube" : ss.is2DArray ? "2d-array" : "2d", Os, {
```

#### 4123. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27642` → after: `L28247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28247) · [Before (L27642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27642)

```diff
-           invertY: null !== (qs = ss.invertY) && void 0 !== qs ? qs : null
+           invertY: null !== (ts = ss.invertY) && void 0 !== ts ? ts : null
```

#### 4124. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27644` → after: `L28249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28249) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27644)

```diff
-       return Fs.hasAlpha = ss.hasAlpha, Fs.level = ss.level, Fs.uvSet = ss.coordinatesIndex, Fs.getAlphaFromRGB = ss.getAlphaFromRGB, Fs.optimizeUVAllocation = ss.optimizeUVAllocation, Fs.invertZ = ss.invertZ, Fs.matrix.set(Ws(ss)), (0, vs.K)(Fs, ss), Fs
+       return hs.hasAlpha = ss.hasAlpha, hs.level = ss.level, hs.uvSet = ss.coordinatesIndex, hs.getAlphaFromRGB = ss.getAlphaFromRGB, hs.optimizeUVAllocation = ss.optimizeUVAllocation, hs.invertZ = ss.invertZ, hs.matrix.set(ns(ss)), (0, zs.L)(hs, ss), hs
```

#### 4125. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27650` → after: `L28255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28255) · [Before (L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27650)

```diff
-       return null !== (Ms = (0, vs.W)(ss)) && void 0 !== Ms ? Ms : is(ss)
+       return null !== (Cs = (0, zs.U)(ss)) && void 0 !== Cs ? Cs : Ts(ss)
```

#### 4126. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27658` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28263) · [Before (L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27658)

```diff
-       return (0, Fs.f)(ss).canvas(ss, Ms, qs)
+       return (0, hs.g)(ss).canvas(ss, Cs, ts)
```

#### 4127. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27680` → after: `L28285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28285) · [Before (L27680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27680)

```diff
-       ss.released || ((0, bs.g)(ss.source.canvas), null === (Ps = ss.mirror) || void 0 === Ps || Ps.update(Ms, qs), (0, vs.r)(ss, Ms, qs))
+       ss.released || ((0, Ps.i)(ss.source.canvas), null === (ks = ss.mirror) || void 0 === ks || ks.update(Cs, ts), (0, zs.l)(ss, Cs, ts))
```

#### 4128. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27686-L27687` → after: `L28291-L28292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28291-L28292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28291-L28292) · [Before (L27686-L27687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27686-L27687)

```diff
-         const as = ss.mirror;
-         as ? (as.scaleTo(Ms, qs), ts(ss, as)) : (Ps.canvas.width = Ms, Ps.canvas.height = qs, ss.source = {
+         const os = ss.mirror;
+         os ? (os.scaleTo(Cs, ts), ws(ss, os)) : (ks.canvas.width = Cs, ks.canvas.height = ts, ss.source = {
```

#### 4129. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27697-L27698` → after: `L28302-L28303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28302-L28303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28302-L28303) · [Before (L27697-L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27697-L27698)

```diff
-       null === qs || void 0 === qs || qs.hB().updateTextureSamplingMode(Ms, qs, !1);
-       const Ps = (0, vs.Z)(ss);
+       null === ts || void 0 === ts || ts.zH().updateTextureSamplingMode(Cs, ts, !1);
+       const ks = (0, zs.W)(ss);
```

#### 4130. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27708` → after: `L28313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28313) · [Before (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27708)

```diff
-       return Ms._cachedTextureMatrix = void 0, Ms._rowGenerationMatrix = void 0, Ms._cachedUOffset = Number.NaN, Ms.kN = () => null, Ms.getTextureMatrix().m
+       return Cs._cachedTextureMatrix = void 0, Cs._rowGenerationMatrix = void 0, Cs._cachedUOffset = Number.NaN, Cs.JY = () => null, Cs.getTextureMatrix().m
```

#### 4131. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27710-L27711` → after: `L28315-L28316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28315-L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28315-L28316) · [Before (L27710-L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27710-L27711)

```diff
-     const Es = new as.Matrix,
-       cs = [as.uB.Zero(), as.uB.Zero(), as.uB.Zero()];
+     const vs = new os.Matrix,
+       ls = [os.pH.Zero(), os.pH.Zero(), os.pH.Zero()];
```

#### 4132. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27723` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28328) · [Before (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27723)

```diff
-       as.Matrix.RotationYawPitchRollToRef(0, 0, gs, Es);
+       os.Matrix.RotationYawPitchRollToRef(0, 0, Os, vs);
```

#### 4133. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27729-L27730` → after: `L28334-L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28334-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28334-L28335) · [Before (L27729-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27729-L27730)

```diff
-         ]) as.uB.TransformCoordinatesFromFloatsToRef(os * Ys - vs * Ys, Bs * bs - Fs * bs, -.5, Es, Os), Os.x += vs * Ys + qs, Os.y += Fs * bs + Ps, Os.z += .5;
-       Xs.Mzs(zs), ds.Mzs(zs), ss.set([Xs.x, Xs.y, Xs.z, 0, ds.x, ds.y, ds.z, 0, zs.x, zs.y, zs.z, 0, 0, 0, 0, 1])
+         ]) os.pH.TransformCoordinatesFromFloatsToRef(qs * Es - zs * Es, fs * Ps - hs * Ps, -.5, vs, Hs), Hs.x += zs * Es + ts, Hs.y += hs * Ps + ks, Hs.z += .5;
+       xs.Sps(ps), Ds.Sps(ps), ss.set([xs.x, xs.y, xs.z, 0, Ds.x, Ds.y, Ds.z, 0, ps.x, ps.y, ps.z, 0, 0, 0, 0, 1])
```

#### 4134. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27734` → after: `L28339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28339) · [Before (L27734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27734)

```diff
-       const qs = (0, gs.eb)(ss),
+       const ts = (0, Os.kb)(ss),
```

#### 4135. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27736` → after: `L28341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28341) · [Before (L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27736)

```diff
-         as = Ps.mirror;
+         os = ks.mirror;
```

#### 4136. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27740` → after: `L28345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28345) · [Before (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27740)

```diff
-         if (Ps.optimizeUVAllocation = !1, as && (as.optimizeUVAllocation = !1), ss)(0, gs.bb)(qs), null === as || void 0 === as || null === (Ys = as.kN()) || void 0 === Ys || Ys.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(as)))
+         if (ks.optimizeUVAllocation = !1, os && (os.optimizeUVAllocation = !1), ss)(0, Os.ib)(ts), null === os || void 0 === os || null === (Es = os.JY()) || void 0 === Es || Es.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(os)))
```

#### 4137. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27742` → after: `L28347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28347) · [Before (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27742)

```diff
-       as ? (as.vOffset = Ms, Ps.matrix.set(as.getTextureMatrix().m)) : Ss(Ps.matrix, {
+       os ? (os.vOffset = Cs, ks.matrix.set(os.getTextureMatrix().m)) : Vs(ks.matrix, {
```

#### 4138. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27747-L27749` → after: `L28352-L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28352-L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28352-L28354) · [Before (L27747-L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27747-L27749)

```diff
-     function Hs(ss, Ms) {
-       (0, gs.C)(ss, Ms), Ms.lN.addOnce((() => {
-         (0, gs._)(ss)
+     function as(ss, Cs) {
+       (0, Os.F)(ss, Cs), Cs.mY.addOnce((() => {
+         (0, Os.fb)(ss)
```

#### 4139. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27754` → after: `L28359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28359) · [Before (L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27754)

```diff
-       var as, Ys;
+       var os, Es;
```

#### 4140. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27766` → after: `L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28371) · [Before (L27766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27766)

```diff
-           ss[Ms] = null !== (as = null === qs || void 0 === qs ? void 0 : qs.mirror) && void 0 !== as ? as : null;
+           ss[Cs] = null !== (os = null === ts || void 0 === ts ? void 0 : ts.mirror) && void 0 !== os ? os : null;
```

#### 4141. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27775` → after: `L28380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28380) · [Before (L27775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27775)

```diff
-         Ps = !qs || qs instanceof vs.n ? Ms : {
+         ks = !ts || ts instanceof zs.k ? Cs : {
```

#### 4142. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27777` → after: `L28382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28382) · [Before (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27777)

```diff
-           diffuseTexture: (0, vs.z)(ss.kN(), qs)
+           diffuseTexture: (0, zs.u)(ss.JY(), ts)
```

#### 4143. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27779-L27780` → after: `L28384-L28385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28384-L28385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28384-L28385) · [Before (L27779-L27780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27779-L27780)

```diff
-         as = (0, gs.eb)(ss);
-       if (as)(0, gs.mb)(as, Ps);
+         os = (0, Os.kb)(ss);
+       if (os)(0, Os.ub)(os, ks);
```

#### 4144. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27793` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28398) · [Before (L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27793)

```diff
-       ss.freeze(), (0, gs.gb)(ss, !0)
+       ss.freeze(), (0, Os.nb)(ss, !0)
```

#### 4145. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27797` → after: `L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28402) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27797)

```diff
-       ss.unfreeze(), (0, gs.gb)(ss, !1)
+       ss.unfreeze(), (0, Os.nb)(ss, !1)
```

#### 4146. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27802-L27803` → after: `L28407-L28408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28407-L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28407-L28408) · [Before (L27802-L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27802-L27803)

```diff
-       const Ps = null !== (qs = (0, Xs.f)(ss)) && void 0 !== qs ? qs : new Xs.b(ss),
-         as = ss;
+       const ks = null !== (ts = (0, xs.g)(ss)) && void 0 !== ts ? ts : new xs.e(ss),
+         os = ss;
```

#### 4147. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27808` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28413) · [Before (L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27808)

```diff
-         "object" === typeof bs ? (gs && as[qs].set(bs[0], bs[1], bs[2]), Ps[qs].set(bs)) : (gs && (as[qs] = bs), Ps[qs] = bs)
+         "object" === typeof Ps ? (Os && os[ts].set(Ps[0], Ps[1], Ps[2]), ks[ts].set(Ps)) : (Os && (os[ts] = Ps), ks[ts] = Ps)
```

#### 4148. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27812` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28417) · [Before (L27812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27812)

```diff
-   40447: (ss, Ms, qs) => {
+   40494: (ss, Cs, ts) => {
```

#### 4149. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27817` → after: `L28422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28422) · [Before (L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27817)

```diff
-     function as(ss) {
+     function os(ss) {
```

#### 4150. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27823` → after: `L28428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28428) · [Before (L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27823)

```diff
-         SB: Ms
+         Qf: Cs
```

#### 4151. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27827` → after: `L28432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28432) · [Before (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27827)

```diff
-         SB: as(Ms)
+         Qf: os(Cs)
```

#### 4152. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27831-L27833` → after: `L28436-L28438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28436-L28438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28436-L28438) · [Before (L27831-L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27831-L27833)

```diff
-       e: () => Ps,
-       h: () => Ys,
-       i: () => as
+       b: () => ks,
+       f: () => Es,
+       g: () => os
```

#### 4153. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27836` → after: `L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28441) · [Before (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27836)

```diff
-   41062: (ss, Ms, qs) => {
+   41101: (ss, Cs, ts) => {
```

#### 4154. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27838-L27839` → after: `L28443-L28444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28443-L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28443-L28444) · [Before (L27838-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27838-L27839)

```diff
-       e: () => os,
-       i: () => Bs
+       c: () => qs,
+       e: () => fs
```

#### 4155. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27841-L27846` → after: `L28446-L28451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28446-L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28446-L28451) · [Before (L27841-L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27841-L27846)

```diff
-     var Ps = qs(40063),
-       as = qs(40371),
-       Ys = qs(40375),
-       bs = qs(40185),
-       gs = qs(40405);
-     const vs = new as.h,
+     var ks = ts(40163),
+       os = ts(40429),
+       Es = ts(40437),
+       Ps = ts(40273),
+       Os = ts(40460);
+     const zs = new os.i,
```

#### 4156. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27851` → after: `L28456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28456) · [Before (L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27851)

```diff
-       return ss.MJ && ss.isEnabled() && !ss.PYs
+       return ss.TT && ss.isEnabled() && !ss.AEs
```

#### 4157. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27855` → after: `L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28460) · [Before (L27855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27855)

```diff
-       var as, bs;
+       var os, Ps;
```

#### 4158. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27858-L27859` → after: `L28463-L28464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28463-L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28463-L28464) · [Before (L27858-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27858-L27859)

```diff
-       } = ss.model, vs = null === (as = gs.parts[qs]) || void 0 === as ? void 0 : as.geometry, Fs = vs && (0, Ys.f)(vs), zs = gs.parts[qs].GJ;
-       if (null === vs || void 0 === vs || !vs.live || !Fs || (null === (bs = Ms.material) || void 0 === bs ? void 0 : bs.fillMode) > 2) throw new Error(`${Ms.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = ss.model, zs = null === (os = Os.parts[ts]) || void 0 === os ? void 0 : os.geometry, hs = zs && (0, Es.p)(zs), ps = Os.parts[ts].LT;
+       if (null === zs || void 0 === zs || !zs.live || !hs || (null === (Ps = Cs.material) || void 0 === Ps ? void 0 : Ps.fillMode) > 2) throw new Error(`${Cs.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```

#### 4159. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27863` → after: `L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28468) · [Before (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27863)

```diff
-         Ps.GJ[2 * Ys] = zs[4 * Ys], Ps.GJ[2 * Ys + 1] = zs[4 * Ys] + zs[4 * Ys + 1], Ps.boxes.set(null !== (Xs = null === (ds = Ms.partBoxes) || void 0 === ds ? void 0 : ds.subarray(6 * Ys, 6 * Ys + 6)) && void 0 !== Xs ? Xs : [...vs.boundsMin, ...vs.boundsMax], 6 * Ys)
+         ks.LT[2 * Es] = ps[4 * Es], ks.LT[2 * Es + 1] = ps[4 * Es] + ps[4 * Es + 1], ks.boxes.set(null !== (xs = null === (Ds = Cs.partBoxes) || void 0 === Ds ? void 0 : Ds.subarray(6 * Es, 6 * Es + 6)) && void 0 !== xs ? xs : [...zs.boundsMin, ...zs.boundsMax], 6 * Es)
```

#### 4160. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27869` → after: `L28474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28474) · [Before (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27869)

```diff
-       if (!ss.dO) return ss.mO.pickWithRay(Ms, Xs);
+       if (!ss.aH) return ss.fT.pickWithRay(Cs, xs);
```

#### 4161. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27872` → after: `L28477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28477) · [Before (L27872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27872)

```diff
-         view: as
+         view: os
```

#### 4162. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27874` → after: `L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28479) · [Before (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27874)

```diff
-       (0, Ys.b)(Ms, Fs);
+       (0, Es.d)(Cs, hs);
```

#### 4163. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27884-L27885` → after: `L28489-L28490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28489-L28490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28489-L28490) · [Before (L27884-L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27884-L27885)

```diff
-         if (!qs.pickable(Ys) || !Xs(Bs) || null === (os = Bs.metadata) || void 0 === os || !os[gs.f] || Bs.metadata[gs.k]) continue;
-         const Os = qs.pickRow(Ys, Fs, Ms.epsilon, as, ds(ss, Bs, Ys, vs), zs); - 1 !== Os && (!bs.hit || Os < bs.distance || Os === bs.distance && Bs.uniqueId < bs.pickedMesh.uniqueId) && (bs = {
+         if (!ts.pickable(Es) || !xs(fs) || null === (qs = fs.metadata) || void 0 === qs || !qs[Os.g] || fs.metadata[Os.l]) continue;
+         const Hs = ts.pickRow(Es, hs, Cs.epsilon, os, Ds(ss, fs, Es, zs), ps); - 1 !== Hs && (!Ps.hit || Hs < Ps.distance || Hs === Ps.distance && fs.uniqueId < Ps.pickedMesh.uniqueId) && (Ps = {
```

#### 4164. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27888` → after: `L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28493) · [Before (L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27888)

```diff
-           pickedPoint: new Ps.uB(zs[0], zs[1], zs[2]),
+           pickedPoint: new ks.pH(ps[0], ps[1], ps[2]),
```

#### 4165. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27896-L27897` → after: `L28501-L28502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28501-L28502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28501-L28502) · [Before (L27896-L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27896-L27897)

```diff
-       const as = Ps.Matrix.IdentityReadOnly.multiply(Ps.Matrix.FromArray(ss.viewMatrix)).multiply(Ps.Matrix.FromArray(ss.projectionMatrix));
-       as.invert();
+       const os = ks.Matrix.IdentityReadOnly.multiply(ks.Matrix.FromArray(ss.viewMatrix)).multiply(ks.Matrix.FromArray(ss.projectionMatrix));
+       os.invert();
```

#### 4166. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27900-L27902` → after: `L28505-L28507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28505-L28507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28505-L28507) · [Before (L27900-L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27900-L27902)

```diff
-         vs = Ps.uB.TransformCoordinatesFromFloatsToRef(Ys, gs, -1, as, new Ps.uB),
-         Fs = Ps.uB.TransformCoordinatesFromFloatsToRef(Ys, gs, 1 - 1e-8, as, new Ps.uB);
-       return new bs.f(vs, Fs.Mzs(vs).normalize())
+         zs = ks.pH.TransformCoordinatesFromFloatsToRef(Es, Os, -1, os, new ks.pH),
+         hs = ks.pH.TransformCoordinatesFromFloatsToRef(Es, Os, 1 - 1e-8, os, new ks.pH);
+       return new Ps.f(zs, hs.Sps(zs).normalize())
```

#### 4167. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27905` → after: `L28510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28510) · [Before (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27905)

```diff
-   40526: (ss, Ms, qs) => {
+   40569: (ss, Cs, ts) => {
```

#### 4168. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27907` → after: `L28512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28512) · [Before (L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27907)

```diff
-       e: () => as
+       c: () => os
```

#### 4169. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27909` → after: `L28514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28514) · [Before (L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27909)

```diff
-     var Ps = qs(40364);
+     var ks = ts(40422);
```

#### 4170. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27911-L27912` → after: `L28516-L28517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28516-L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28516-L28517) · [Before (L27911-L27912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27911-L27912)

```diff
-     function as(ss, Ms, qs, as, Ys, bs) {
-       (0, Ps.m)(ss, Ms, qs, as), Ys && ss.oX.set(Ys[0], Ys[1], Ys[2]), bs && ss.rotation.set(bs[0], bs[1], bs[2])
+     function os(ss, Cs, ts, os, Es, Ps) {
+       (0, ks.s)(ss, Cs, ts, os), Es && ss.jx.set(Es[0], Es[1], Es[2]), Ps && ss.rotation.set(Ps[0], Ps[1], Ps[2])
```

#### 4171. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27915` → after: `L28520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28520) · [Before (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27915)

```diff
-   40529: (ss, Ms, qs) => {
+   40574: (ss, Cs, ts) => {
```

#### 4172. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27917-L27919` → after: `L28522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28522) · [Before (L27917-L27919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27917-L27919)

```diff
-       b: () => Fs,
-       d: () => vs,
-       f: () => ds,
+       e: () => hs,
```

#### 4173. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27921-L27922` → after: `L28524-L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28524-L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28524-L28527) · [Before (L27921-L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27921-L27922)

```diff
-       j: () => gs,
-       l: () => zs
+       l: () => Ds,
+       p: () => xs,
+       q: () => Os,
+       t: () => ps
```

#### 4174. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27924-L27927` → after: `L28529-L28532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28529-L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28529-L28532) · [Before (L27924-L27927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27924-L27927)

```diff
-     var Ps = qs(40354),
-       as = qs(40532),
-       Ys = qs(40248);
-     var bs = qs(40267);
+     var ks = ts(40409),
+       os = ts(40581),
+       Es = ts(40317);
+     var Ps = ts(40335);
```

#### 4175. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27931` → after: `L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28536) · [Before (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27931)

```diff
-         Wd: Ms
+         mD: Cs
```

#### 4176. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27934-L27937` → after: `L28539-L28542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28539-L28542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28539-L28542) · [Before (L27934-L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27934-L27937)

```diff
-         holderRotation: as,
-         cMs: Ys
-       } = ss.model.EMs, bs = qs.PMs();
-       Ps[0] = bs[0], Ps[1] = bs[1], Ps[2] = bs[2], 0 !== qs.xss ? (as[0] = qs.pitch + qs.DJ[0] + qs.cameraRotationOffset[0], as[1] = qs.heading + qs.DJ[1] + qs.cameraRotationOffset[1], as[2] = qs.PX + qs.DJ[2] + qs.cameraRotationOffset[2]) : (as[0] = qs.pitch + qs.DJ[0], as[1] =  … [truncated]
+         holderRotation: os,
+         bCs: Es
+       } = ss.model.BCs, Ps = ts.pCs();
+       ks[0] = Ps[0], ks[1] = Ps[1], ks[2] = Ps[2], 0 !== ts.Yss ? (os[0] = ts.pitch + ts.KT[0] + ts.cameraRotationOffset[0], os[1] = ts.heading + ts.KT[1] + ts.cameraRotationOffset[1], os[2] = ts.yx + ts.KT[2] + ts.cameraRotationOffset[2]) : (os[0] = ts.pitch + ts.KT[0], os[1] =  … [truncated]
```

#### 4177. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27944` → after: `L28549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28549) · [Before (L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27944)

```diff
-         view: as
+         view: os
```

#### 4178. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27946` → after: `L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28551) · [Before (L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27946)

```diff
-       as.fogMode = 3, as.fogStart = Ms, as.fogEnd = qs, as.fogColour.set(Ps), ss.Jzs.setBabylonFog(ss, Ms, qs, Ps)
+       os.fogMode = 3, os.fogStart = Cs, os.fogEnd = ts, os.fogColour.set(ks), ss.ips.setBabylonFog(ss, Cs, ts, ks)
```

#### 4179. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27952` → after: `L28557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28557) · [Before (L27952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27952)

```diff
-           view: as
+           view: os
```

#### 4180. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27954` → after: `L28559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28559) · [Before (L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27954)

```diff
-         Ys = Ps.j;
+         Es = ks.l;
```

#### 4181. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27957` → after: `L28562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28562) · [Before (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27957)

```diff
-         as.lights[ss + Ys.kind] = Ps.g.directional, as.lights[ss + Ys.vector] = qs[bs][0], as.lights[ss + Ys.vector + 1] = qs[bs][1], as.lights[ss + Ys.vector + 2] = qs[bs][2], as.lights.fill(Fs[bs], ss + Ys.diffuse, ss + Ys.specular + 3), as.lights[ss + Ys.range] = Number.MAX_VA … [truncated]
+         os.lights[ss + Es.kind] = ks.h.directional, os.lights[ss + Es.vector] = ts[Ps][0], os.lights[ss + Es.vector + 1] = ts[Ps][1], os.lights[ss + Es.vector + 2] = ts[Ps][2], os.lights.fill(hs[Ps], ss + Es.diffuse, ss + Es.specular + 3), os.lights[ss + Es.range] = Number.MAX_VA … [truncated]
```

#### 4182. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27959` → after: `L28564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28564) · [Before (L27959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27959)

```diff
-       as.lightCount = qs.length, as.lightsEnabled = !0
+       os.lightCount = ts.length, os.lightsEnabled = !0
```

#### 4183. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27963` → after: `L28568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28568) · [Before (L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27963)

```diff
-       ss.SXs = Ms(ss, "camScreen", (0, as.i)({
+       ss.jxs = Cs(ss, "camScreen", (0, os.i)({
```

#### 4184. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27966-L27967` → after: `L28571-L28572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28571-L28572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28571-L28572) · [Before (L27966-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27966-L27967)

```diff
-       })), ss.SXs.NB = !0, ss.SXs.position.set(0, 0, ss.model.EMs.near + 1 / 512), ss.SXs.parent = ss.camera, ss.PJ(ss.SXs);
-       const qs = (0, Ys.u)("camera_screen_mat", ss.mO);
+       })), ss.jxs.hH = !0, ss.jxs.position.set(0, 0, ss.model.BCs.near + 1 / 512), ss.jxs.parent = ss.camera, ss.wT(ss.jxs);
+       const ts = (0, Es.y)("camera_screen_mat", ss.fT);
```

#### 4185. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27969` → after: `L28574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28574) · [Before (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27969)

```diff
-       ss.pXs = qs.mirror, (Ps = ss.pXs).uniqueId = Number.MAX_SAFE_INTEGER, (0, Ys.eb)(Ps).uniqueId = Number.MAX_SAFE_INTEGER, (0, Ys.mb)(qs, {
+       ss.sDs = ts.mirror, (ks = ss.sDs).uniqueId = Number.MAX_SAFE_INTEGER, (0, Es.kb)(ks).uniqueId = Number.MAX_SAFE_INTEGER, (0, Es.ub)(ts, {
```

#### 4186. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27974` → after: `L28579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28579) · [Before (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27974)

```diff
-       }), ss.SXs.WU(!1), (0, bs.r)(ss.pXs), ss.SXs.material = ss.pXs
+       }), ss.jxs.wG(!1), (0, Ps.l)(ss.sDs), ss.jxs.material = ss.sDs
```

#### 4187. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27977` → after: `L28582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28582) · [Before (L27977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27977)

```diff
-   40364: (ss, Ms, qs) => {
+   40422: (ss, Cs, ts) => {
```

#### 4188. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27979-L27983` → after: `L28584-L28586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28584-L28586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28584-L28586) · [Before (L27979-L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27979-L27983)

```diff
-       b: () => is,
-       d: () => Ws,
-       g: () => Ds,
-       h: () => Qs,
-       j: () => Zs,
+       e: () => Ts,
+       i: () => ns,
+       l: () => Ms,
```

#### 4189. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27985` → after: `L28588-L28590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28588-L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28588-L28590) · [Before (L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27985)

```diff
-       o: () => Gs
+       p: () => As,
+       s: () => ws,
+       u: () => Xs
```

#### 4190. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27987-L27991` → after: `L28592-L28596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28592-L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28592-L28596) · [Before (L27987-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27987-L27991)

```diff
-     var Ps = qs(40063),
-       as = qs(40356),
-       Ys = qs(40386),
-       bs = qs(40371),
-       gs = qs(40403);
+     var ks = ts(40163),
+       os = ts(40413),
+       Es = ts(40449),
+       Ps = ts(40429),
+       Os = ts(40453);
```

#### 4191. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27994` → after: `L28599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28599) · [Before (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27994)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.cMs = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.bCs = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 4192. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27997-L28000` → after: `L28602-L28605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28602-L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28602-L28605) · [Before (L27997-L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L27997-L28000)

```diff
-     var Fs = qs(40354),
-       zs = qs(40394),
-       Xs = qs(40248),
-       ds = qs(40260);
+     var hs = ts(40409),
+       ps = ts(40451),
+       xs = ts(40317),
+       Ds = ts(40328);
```

#### 4193. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28003` → after: `L28608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28608) · [Before (L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28003)

```diff
-         this.view = new Fs.l, this.EMs = new vs, this.earthSky = null, this.skyCube = null, this.nodes = new Ys.f, this.meshes = new bs.k(this.nodes)
+         this.view = new hs.n, this.BCs = new zs, this.earthSky = null, this.skyCube = null, this.nodes = new Es.i, this.meshes = new Ps.k(this.nodes)
```

#### 4194. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28010-L28012` → after: `L28615-L28617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28615-L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28615-L28617) · [Before (L28010-L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28010-L28012)

```diff
-           materials: (0, Xs.F)(),
-           textures: (0, ds.O)(),
-           geometries: (0, zs.i)(),
+           materials: (0, xs.J)(),
+           textures: (0, Ds.M)(),
+           geometries: (0, ps.q)(),
```

#### 4195. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28019` → after: `L28624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28624) · [Before (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28019)

```diff
-     var Bs = qs(40405);
+     var fs = ts(40460);
```

#### 4196. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28026-L28028` → after: `L28631-L28633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28631-L28633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28631-L28633) · [Before (L28026-L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28026-L28028)

```diff
-       7: Ys.b.all,
-       2: Ys.b.y,
-       135: Ys.b.usePosition
+       7: Es.d.all,
+       2: Es.d.y,
+       135: Es.d.usePosition
```

#### 4197. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28033` → after: `L28638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28638) · [Before (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28033)

```diff
-       Ps && (0, as.e)(Ps) && ss.model.nodes.setParent(qs, Ps.row)
+       ks && (0, os.e)(ks) && ss.model.nodes.setParent(ts, ks.row)
```

#### 4198. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28037` → after: `L28642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28642) · [Before (L28037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28037)

```diff
-       ss.position.Izs(Ms, qs, Ps) || ss.position.set(Ms, qs, Ps)
+       ss.position.oxs(Cs, ts, ks) || ss.position.set(Cs, ts, ks)
```

#### 4199. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28040-L28041` → after: `L28645-L28646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28645-L28646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28645-L28646) · [Before (L28040-L28041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28040-L28041)

```diff
-     function Gs(ss, Ms, qs, as, Ys) {
-       ss.rotationQuaternion ? ss.rotationQuaternion.set(Ms, qs, as, Ys) : ss.rotationQuaternion = new Ps.Quaternion(Ms, qs, as, Ys)
+     function Xs(ss, Cs, ts, os, Es) {
+       ss.rotationQuaternion ? ss.rotationQuaternion.set(Cs, ts, os, Es) : ss.rotationQuaternion = new ks.Quaternion(Cs, ts, os, Es)
```

#### 4200. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28045` → after: `L28650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28650) · [Before (L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28045)

```diff
-       const as = -Math.atan2(Ps, Ms) + Math.PI / 2,
+       const os = -Math.atan2(ks, Cs) + Math.PI / 2,
```

#### 4201. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28047` → after: `L28652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28652) · [Before (L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28047)

```diff
-       ss.rotation.set(Ys + 0, as + 0, 0)
+       ss.rotation.set(Es + 0, os + 0, 0)
```

#### 4202. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28053` → after: `L28658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28658) · [Before (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28053)

```diff
-         nodes: as
+         nodes: os
```

#### 4203. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28055` → after: `L28660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28660) · [Before (L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28055)

```diff
-       Ps.setListed(Ms.row, qs && (0 === (as.flags[Ms.row] & Ys.c.mesh) || Number.isNaN(Ps.radius[Ms.row]))), Ps.setFlag(Ms.row, bs.e.visible, qs)
+       ks.setListed(Cs.row, ts && (0 === (os.flags[Cs.row] & Es.g.mesh) || Number.isNaN(ks.radius[Cs.row]))), ks.setFlag(Cs.row, Ps.d.visible, ts)
```

#### 4204. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28062-L28063` → after: `L28667-L28668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28667-L28668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28667-L28668) · [Before (L28062-L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28062-L28063)

```diff
-       } = ss, as = Ms.row, bs = 0 !== (qs.nodes.flags[as] & Ys.c.mesh);
-       qs.meshes.setListed(as, !1, bs), Ps.nodes[as] = null, bs && qs.meshes.setParts(as, null), qs.nodes.dispose(as), Ms.metadata && (Ms.metadata[Bs.J] = void 0)
+       } = ss, os = Cs.row, Ps = 0 !== (ts.nodes.flags[os] & Es.g.mesh);
+       ts.meshes.setListed(os, !1, Ps), ks.nodes[os] = null, Ps && ts.meshes.setParts(os, null), ts.nodes.dispose(os), Cs.metadata && (Cs.metadata[fs.G] = void 0)
```

#### 4205. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28069-L28073` → after: `L28674-L28678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28674-L28678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28674-L28678) · [Before (L28069-L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28069-L28073)

```diff
-       Fbs: ss => ss.model.view,
-       EMs: ss => ss.model.EMs,
-       JV: as.e,
-       Vbs(ss, Ms) {
-         (0, as.e)(Ms) && function(ss, Ms) {
+       nPs: ss => ss.model.view,
+       BCs: ss => ss.model.BCs,
+       pN: os.e,
+       zOs(ss, Cs) {
+         (0, os.e)(Cs) && function(ss, Cs) {
```

#### 4206. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28078` → after: `L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28683) · [Before (L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28078)

```diff
-             metadata: as
+             metadata: os
```

#### 4207. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28080` → after: `L28685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28685) · [Before (L28080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28080)

```diff
-           if (null !== as && void 0 !== as && as[Bs.F] && !Ms.parent) {
+           if (null !== os && void 0 !== os && os[fs.F] && !Cs.parent) {
```

#### 4208. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28084` → after: `L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28689) · [Before (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28084)

```diff
-             as[Bs.J] = Ys, qs.setRadius(Ps, Ys), qs.setFlag(Ps, bs.e.textPlane | bs.e.alwaysSelect, !0)
+             os[fs.G] = Es, ts.setRadius(ks, Es), ts.setFlag(ks, Ps.d.textPlane | Ps.d.alwaysSelect, !0)
```

#### 4209. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28089-L28090` → after: `L28694-L28695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28694-L28695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28694-L28695) · [Before (L28089-L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28089-L28090)

```diff
-       Nqs(ss, Ms, qs) {
-         (0, as.e)(Ms) && Us(ss, Ms, qs)
+       pks(ss, Cs, ts) {
+         (0, os.e)(Cs) && Ss(ss, Cs, ts)
```

#### 4210. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28092` → after: `L28697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28697) · [Before (L28092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28092)

```diff
-       oPs(ss, Ms) {
+       Fks(ss, Cs) {
```

#### 4211. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28098-L28101` → after: `L28703-L28706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28703-L28706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28703-L28706) · [Before (L28098-L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28098-L28101)

```diff
-         } = ss.model, as = ss.sceneMirror.nodes;
-         for (let bs = 0; bs < as.length; bs++) {
-           const ss = as[bs];
-           if (0 !== (Ps.flags[bs] & Ys.c.mesh) && !(0, Bs.B)(ss)) {
+         } = ss.model, os = ss.sceneMirror.nodes;
+         for (let Ps = 0; Ps < os.length; Ps++) {
+           const ss = os[Ps];
+           if (0 !== (ks.flags[Ps] & Es.g.mesh) && !(0, fs.C)(ss)) {
```

#### 4212. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28109` → after: `L28714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28714) · [Before (L28109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28109)

```diff
-   40940: (ss, Ms, qs) => {
+   40977: (ss, Cs, ts) => {
```

#### 4213. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28111` → after: `L28716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28716) · [Before (L28111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28111)

```diff
-       c: () => Xs,
+       d: () => xs,
```

#### 4214. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28113-L28114` → after: `L28718-L28719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28718-L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28718-L28719) · [Before (L28113-L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28113-L28114)

```diff
-       i: () => Gs,
-       l: () => ds,
+       j: () => Xs,
+       k: () => Ds,
```

#### 4215. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28116-L28117` → after: `L28721-L28722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28721-L28722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28721-L28722) · [Before (L28116-L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28116-L28117)

```diff
-       n: () => Fs,
-       p: () => Bs,
+       o: () => hs,
+       q: () => fs,
```

#### 4216. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28120-L28125` → after: `L28725-L28730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28725-L28730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28725-L28730) · [Before (L28120-L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28120-L28125)

```diff
-     var Ps = qs(40945),
-       as = qs(40954),
-       Ys = qs(40356),
-       bs = qs(40394),
-       gs = qs(40938),
-       vs = qs(40509);
+     var ks = ts(40984),
+       os = ts(40986),
+       Es = ts(40413),
+       Ps = ts(40451),
+       Os = ts(40974),
+       zs = ts(40556);
```

#### 4217. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28128` → after: `L28733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28733) · [Before (L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28128)

```diff
-       return ss.dO ? Gs(ss, Ms, qs, as.d) : (0, vs.d)().meshFromArrays(Ms, qs, ss.kN())
+       return ss.aH ? Xs(ss, Cs, ts, os.b) : (0, zs.d)().meshFromArrays(Cs, ts, ss.JY())
```

#### 4218. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28132` → after: `L28737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28737) · [Before (L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28132)

```diff
-       return ss.dO ? Fs(ss, Ms, qs) : (0, vs.d)().plainMeshFromArrays(Ms, qs, ss.kN(), !0)
+       return ss.aH ? hs(ss, Cs, ts) : (0, zs.d)().plainMeshFromArrays(Cs, ts, ss.JY(), !0)
```

#### 4219. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28137` → after: `L28742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28742) · [Before (L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28137)

```diff
-         const qs = (0, bs.e)(Ms);
+         const ts = (0, Ps.j)(Cs);
```

#### 4220. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28143` → after: `L28748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28748) · [Before (L28143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28143)

```diff
-       return ss.Jzs.linesFromArrays(ss, Ms, qs)
+       return ss.ips.linesFromArrays(ss, Cs, ts)
```

#### 4221. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28147` → after: `L28752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28752) · [Before (L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28147)

```diff
-       return ss.dO ? new as.d(ss, Ms, ss.kN().getUniqueId(), null, !1, new Int32Array(0)) : new((0, vs.d)().Mesh)(Ms, ss.kN())
+       return ss.aH ? new os.b(ss, Cs, ss.JY().getUniqueId(), null, !1, new Int32Array(0)) : new((0, zs.d)().Mesh)(Cs, ss.JY())
```

#### 4222. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28151` → after: `L28756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28756) · [Before (L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28151)

```diff
-       return ss.dO ? (0, Ys.f)(ss, Ms) : new((0, vs.d)().TransformNode)(Ms, ss.kN())
+       return ss.aH ? (0, Es.g)(ss, Cs) : new((0, zs.d)().TransformNode)(Cs, ss.JY())
```

#### 4223. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28168` → after: `L28773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28773) · [Before (L28168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28168)

```diff
-         normal: as,
+         normal: os,
```

#### 4224. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28174` → after: `L28779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28779) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28174)

```diff
-         normals: as,
+         normals: os,
```

#### 4225. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28176` → after: `L28781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28781) · [Before (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28176)

```diff
-         indices: null !== (Ms = ss.Mgs()) && void 0 !== Ms ? Ms : [],
+         indices: null !== (Cs = ss.DOs()) && void 0 !== Cs ? Cs : [],
```

#### 4226. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28191` → after: `L28796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28796) · [Before (L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28191)

```diff
-         Xs = Ps.some((ss => ss.yN || ss.sideOrientation !== Fs.sideOrientation));
+         xs = ks.some((ss => ss.kN || ss.sideOrientation !== hs.sideOrientation));
```

#### 4227. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28197-L28198` → after: `L28802-L28803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28802-L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28802-L28803) · [Before (L28197-L28198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28197-L28198)

```diff
-           var qs, Ps, as, Ys;
-           return (null !== (qs = null === (Ps = ss.material) || void 0 === Ps ? void 0 : Ps.uniqueId) && void 0 !== qs ? qs : -1) - (null !== (as = null === (Ys = Ms.material) || void 0 === Ys ? void 0 : Ys.uniqueId) && void 0 !== as ? as : -1)
+           var ts, ks, os, Es;
+           return (null !== (ts = null === (ks = ss.material) || void 0 === ks ? void 0 : ks.uniqueId) && void 0 !== ts ? ts : -1) - (null !== (os = null === (Es = Cs.material) || void 0 === Es ? void 0 : Es.uniqueId) && void 0 !== os ? os : -1)
```

#### 4228. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28208-L28211` → after: `L28813-L28816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28813-L28816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28813-L28816) · [Before (L28208-L28211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28208-L28211)

```diff
-             as = ss;
-           for (let Ms = 0; Ms < qs.GJ.length; Ms += 4) {
-             const [Ys, bs] = [as + qs.GJ[Ms], qs.GJ[Ms + 1]], gs = os.length - 4;
-             gs >= 0 && os[gs + 2] === Ps && os[gs] + os[gs + 1] === Ys ? os[gs + 1] += bs : os.push(Ys, bs, Ps, 0), ss = Math.max(ss, Ys + bs)
+             os = ss;
+           for (let Cs = 0; Cs < ts.LT.length; Cs += 4) {
+             const [Es, Ps] = [os + ts.LT[Cs], ts.LT[Cs + 1]], Os = qs.length - 4;
+             Os >= 0 && qs[Os + 2] === ks && qs[Os] + qs[Os + 1] === Es ? qs[Os + 1] += Ps : qs.push(Es, Ps, ks, 0), ss = Math.max(ss, Es + Ps)
```

#### 4229. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28215-L28216` → after: `L28820-L28821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28820-L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28820-L28821) · [Before (L28215-L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28215-L28216)

```diff
-       const Bs = (0, gs.g)(Ps.map((ss => [is(ss), ss.getWorldMatrix().m]))),
-         Os = `${Fs.name}_merged`,
+       const fs = (0, Os.h)(ks.map((ss => [Ts(ss), ss.getWorldMatrix().m]))),
+         Hs = `${hs.name}_merged`,
```

#### 4230. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28218-L28219` → after: `L28823-L28824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28823-L28824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28823-L28824) · [Before (L28218-L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28218-L28219)

```diff
-         Zs = Int32Array.from(os, ((ss, Ms) => Ms % 4 === 2 ? 0 : Ms % 4 === 3 ? ts : ss)),
-         Us = Gs(Fs.OX, Os, Bs, as.d, Ms ? Zs : void 0);
+         As = Int32Array.from(qs, ((ss, Cs) => Cs % 4 === 2 ? 0 : Cs % 4 === 3 ? ws : ss)),
+         Ss = Xs(hs.CD, Hs, fs, os.b, Cs ? As : void 0);
```

#### 4231. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28221` → after: `L28826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28826) · [Before (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28221)

```diff
-       for (const as of Ps) as.dispose();
+       for (const os of ks) os.dispose();
```

#### 4232. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28224-L28226` → after: `L28829-L28831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28829-L28831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28829-L28831) · [Before (L28224-L28226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28224-L28226)

```diff
-       for (let as = 0; as < os.length; as += 4) {
-         const [ss, Ms] = (0, bs.l)(os[as + 1], ((ss, Ms) => Bs.positions[3 * Bs.indices[os[as] + ss] + Ms]));
-         Us.partBoxes.set([...ss, ...Ms], as / 4 * 6)
+       for (let os = 0; os < qs.length; os += 4) {
+         const [ss, Cs] = (0, Ps.u)(qs[os + 1], ((ss, Cs) => fs.positions[3 * fs.indices[qs[os] + ss] + Cs]));
+         Ss.partBoxes.set([...ss, ...Cs], os / 4 * 6)
```

#### 4233. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28230-L28231` → after: `L28835-L28836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28835-L28836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28835-L28836) · [Before (L28230-L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28230-L28231)

```diff
-         uniqueId: Fs.kN().getUniqueId(),
-         zPs: ds,
+         uniqueId: hs.JY().getUniqueId(),
+         Vks: Ds,
```

#### 4234. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28237` → after: `L28842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28842) · [Before (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28237)

```diff
-     function Gs(ss, Ms, qs, as) {
+     function Xs(ss, Cs, ts, os) {
```

#### 4235. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28239-L28242` → after: `L28844-L28847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28844-L28847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28844-L28847) · [Before (L28239-L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28239-L28242)

```diff
-       const gs = (0, bs.e)(qs);
-       (0, bs.f)(gs);
-       const vs = new as(ss, Ms, ss.kN().getUniqueId(), gs, !0, Ys);
-       return (0, Ps.b)(), vs
+       const Os = (0, Ps.j)(ts);
+       (0, Ps.n)(Os);
+       const zs = new os(ss, Cs, ss.JY().getUniqueId(), Os, !0, Es);
+       return (0, ks.d)(), zs
```

#### 4236. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28245` → after: `L28850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28850) · [Before (L28245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28245)

```diff
-   40215: (ss, Ms, qs) => {
+   40294: (ss, Cs, ts) => {
```

#### 4237. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28248-L28249` → after: `L28853-L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28853-L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28853-L28856) · [Before (L28248-L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28248-L28249)

```diff
-       B: () => os,
-       Cb: () => Us,
+       Ab: () => Ms,
+       C: () => xs,
+       D: () => ps,
+       Db: () => Fs,
```

#### 4238. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28253-L28255` → after: `L28859-L28860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28859-L28860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28859-L28860) · [Before (L28253-L28255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28253-L28255)

```diff
-       Gb: () => Ds,
-       I: () => Es,
-       Jb: () => Ks,
+       Hb: () => Ts,
+       J: () => Es,
```

#### 4239. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28258` → after: `L28865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28865) · [Before (L28258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28258)

```diff
-       O: () => Ys,
+       Pb: () => Gs,
```

#### 4240. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28260-L28262` → after: `L28867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28867) · [Before (L28260-L28262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28260-L28262)

```diff
-       Rb: () => Gs,
-       T: () => xs,
-       Vb: () => Ss,
+       T: () => as,
```

#### 4241. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28264-L28265` → after: `L28869-L28870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28869-L28870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28869-L28870) · [Before (L28264-L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28264-L28265)

```diff
-       Wb: () => ps,
-       _: () => Hs,
+       Z: () => Us,
+       ab: () => cs,
```

#### 4242. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28267-L28269` → after: `L28872-L28873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28872-L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28872-L28873) · [Before (L28267-L28269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28267-L28269)

```diff
-       db: () => as,
-       e: () => Ps,
-       eb: () => ks,
+       d: () => ks,
+       db: () => rs,
```

#### 4243. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28271-L28274` → after: `L28875-L28879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28875-L28879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28875-L28879) · [Before (L28271-L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28271-L28274)

```diff
-       i: () => Os,
-       kb: () => Cs,
-       l: () => cs,
-       m: () => ts,
+       h: () => Hs,
+       jb: () => us,
+       k: () => ls,
+       lb: () => is,
+       o: () => ws,
```

#### 4244. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28276-L28277` → after: `L28881-L28882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28881-L28882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28881-L28882) · [Before (L28276-L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28276-L28277)

```diff
-       p: () => vs,
-       pb: () => Qs,
+       q: () => zs,
+       rb: () => ys,
```

#### 4245. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28279` → after: `L28884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28884) · [Before (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28279)

```diff
-       tb: () => ys,
+       u: () => gs,
```

#### 4246. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28282-L28283` → after: `L28887-L28888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28887-L28888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28887-L28888) · [Before (L28282-L28283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28282-L28283)

```diff
-       y: () => ds,
-       yb: () => fs
+       wb: () => hs,
+       y: () => qs
```

#### 4247. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28290` → after: `L28895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28895) · [Before (L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28290)

```diff
-     function as(ss) {
+     function os(ss) {
```

#### 4248. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28295` → after: `L28900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28900) · [Before (L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28295)

```diff
-       return as(ss) ? qs : Ms
+       return os(ss) ? ts : Cs
```

#### 4249. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28309` → after: `L28914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28914) · [Before (L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28309)

```diff
-       if (!as(ss)) return Ms;
+       if (!os(ss)) return Cs;
```

#### 4250. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28311` → after: `L28916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28916) · [Before (L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28311)

```diff
-       if (!qs) throw new Error(`No WGSL name for shader type "${Ms}"`);
+       if (!ts) throw new Error(`No WGSL name for shader type "${Cs}"`);
```

#### 4251. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28316-L28317` → after: `L28921-L28922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28921-L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28921-L28922) · [Before (L28316-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28316-L28317)

```diff
-       for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
-       return `${gs(ss,Ms)}(${Ps.join(", ")})`
+       for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
+       return `${Os(ss,Cs)}(${ks.join(", ")})`
```

#### 4252. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28325` → after: `L28930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28930) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28325)

```diff
-       return as(ss) ? `var ${qs}: ${gs(ss,Ms)} = ${Ps};` : `${Bs(ss,Ys)}${Ms} ${qs} = ${Ps};`
+       return os(ss) ? `var ${ts}: ${Os(ss,Cs)} = ${ks};` : `${fs(ss,Es)}${Cs} ${ts} = ${ks};`
```

#### 4253. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28329` → after: `L28934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28934) · [Before (L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28329)

```diff
-       return as(ss) ? `var ${qs}: ${gs(ss,Ms)};` : `${Ms} ${qs};`
+       return os(ss) ? `var ${ts}: ${Os(ss,Cs)};` : `${Cs} ${ts};`
```

#### 4254. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28333` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28938) · [Before (L28333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28333)

```diff
-       return as(ss) ? `const ${qs}: ${gs(ss,Ms)} = ${Ps};` : `const ${Ms} ${qs} = ${Ps};`
+       return os(ss) ? `const ${ts}: ${Os(ss,Cs)} = ${ks};` : `const ${Cs} ${ts} = ${ks};`
```

#### 4255. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28337-L28338` → after: `L28942-L28943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28942-L28943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28942-L28943) · [Before (L28337-L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28337-L28338)

```diff
-       if (as(ss)) {
-         return `fn ${qs}(${Ps.map((Ms=>`${Ms.name}: ${gs(ss,Ms.type)}`)).join(", ")}) -> ${gs(ss,Ms)} {${Ys}}`
+       if (os(ss)) {
+         return `fn ${ts}(${ks.map((Cs=>`${Cs.name}: ${Os(ss,Cs.type)}`)).join(", ")}) -> ${Os(ss,Cs)} {${Es}}`
```

#### 4256. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28340` → after: `L28945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28945) · [Before (L28340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28340)

```diff
-       return `${Ms} ${qs}(${Ps.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Ys}}`
+       return `${Cs} ${ts}(${ks.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Es}}`
```

#### 4257. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28344` → after: `L28949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28949) · [Before (L28344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28344)

```diff
-       return !Ms || as(ss) ? "" : `${Ms} `
+       return !Cs || os(ss) ? "" : `${Cs} `
```

#### 4258. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28348` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28953) · [Before (L28348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28348)

```diff
-       return as(ss) ? `attribute ${Ms}: ${gs(ss,qs)};` : `attribute ${Bs(ss,Ps)}${qs} ${Ms};`
+       return os(ss) ? `attribute ${Cs}: ${Os(ss,ts)};` : `attribute ${fs(ss,ks)}${ts} ${Cs};`
```

#### 4259. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28352` → after: `L28957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28957) · [Before (L28352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28352)

```diff
-       return as(ss) ? `varying ${Ms}: ${gs(ss,qs)};` : `varying ${Bs(ss,Ps)}${qs} ${Ms};`
+       return os(ss) ? `varying ${Cs}: ${Os(ss,ts)};` : `varying ${fs(ss,ks)}${ts} ${Cs};`
```

#### 4260. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28356` → after: `L28961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28961) · [Before (L28356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28356)

```diff
-       return as(ss) ? `uniform ${Ms}: ${gs(ss,qs)};` : `uniform ${qs} ${Ms};`
+       return os(ss) ? `uniform ${Cs}: ${Os(ss,ts)};` : `uniform ${ts} ${Cs};`
```

#### 4261. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28360` → after: `L28965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28965) · [Before (L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28360)

```diff
-       return as(ss) ? "vertexOutputs.position" : "gl_Position"
+       return os(ss) ? "vertexOutputs.position" : "gl_Position"
```

#### 4262. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28364` → after: `L28969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28969) · [Before (L28364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28364)

```diff
-       return as(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Ms}}` : `void main() {${Ms}}`
+       return os(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Cs}}` : `void main() {${Cs}}`
```

#### 4263. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28368` → after: `L28973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28973) · [Before (L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28368)

```diff
-       return as(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Ms}}` : `void main() {${Ms}}`
+       return os(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Cs}}` : `void main() {${Cs}}`
```

#### 4264. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28372-L28373` → after: `L28977-L28978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28977-L28978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28977-L28978) · [Before (L28372-L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28372-L28373)

```diff
-       if (as(ss)) {
-         return [`var ${Ms}Sampler: sampler;`, `var ${Ms}: ${"2dArray"===qs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+       if (os(ss)) {
+         return [`var ${Cs}Sampler: sampler;`, `var ${Cs}: ${"2dArray"===ts?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 4265. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28375` → after: `L28980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28980) · [Before (L28375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28375)

```diff
-       return `uniform highp ${"2dArray"===qs?"sampler2DArray":"sampler2D"} ${Ms};`
+       return `uniform highp ${"2dArray"===ts?"sampler2DArray":"sampler2D"} ${Cs};`
```

#### 4266. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28379` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28984) · [Before (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28379)

```diff
-       return as(ss) ? `textureSample(${Ms}, ${Ms}Sampler, ${qs})` : `texture2D(${Ms}, ${qs})`
+       return os(ss) ? `textureSample(${Cs}, ${Cs}Sampler, ${ts})` : `texture2D(${Cs}, ${ts})`
```

#### 4267. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28383-L28384` → after: `L28988-L28989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28988-L28989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28988-L28989) · [Before (L28383-L28384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28383-L28384)

```diff
-       if (as(ss)) {
-         return `${Ys?"textureSampleLevel":"textureSample"}(${Ms}, ${Ms}Sampler, ${qs}, ${Fs(ss,`round(${Ps})`)}${Ys?`, ${Ys}`:""})`
+       if (os(ss)) {
+         return `${Es?"textureSampleLevel":"textureSample"}(${Cs}, ${Cs}Sampler, ${ts}, ${hs(ss,`round(${ks})`)}${Es?`, ${Es}`:""})`
```

#### 4268. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28387` → after: `L28992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28992) · [Before (L28387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28387)

```diff
-       return Ys ? `textureLod(${Ms}, ${bs}, ${Ys})` : `texture(${Ms}, ${bs})`
+       return Es ? `textureLod(${Cs}, ${Ps}, ${Es})` : `texture(${Cs}, ${Ps})`
```

#### 4269. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28391` → after: `L28996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R28996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L28996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L28996) · [Before (L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28391)

```diff
-       return as(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       return os(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 4270. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28395` → after: `L29000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29000) · [Before (L28395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28395)

```diff
-       return as(ss) ? {
+       return os(ss) ? {
```

#### 4271. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28403` → after: `L29008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29008) · [Before (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28403)

```diff
-       return as(ss) ? `vertexInputs.${Ms}` : Ms
+       return os(ss) ? `vertexInputs.${Cs}` : Cs
```

#### 4272. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28407` → after: `L29012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29012) · [Before (L28407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28407)

```diff
-       return as(ss) ? `vertexOutputs.${Ms}` : Ms
+       return os(ss) ? `vertexOutputs.${Cs}` : Cs
```

#### 4273. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28410-L28411` → after: `L29015-L29016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29015-L29016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29015-L29016) · [Before (L28410-L28411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28410-L28411)

```diff
-     function Hs(ss, Ms) {
-       return as(ss) ? `fragmentInputs.${Ms}` : Ms
+     function as(ss, Cs) {
+       return os(ss) ? `fragmentInputs.${Cs}` : Cs
```

#### 4274. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28415` → after: `L29020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29020) · [Before (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28415)

```diff
-       return as(ss) ? `uniforms.${Ms}` : Ms
+       return os(ss) ? `uniforms.${Cs}` : Cs
```

#### 4275. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28419` → after: `L29024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29024) · [Before (L28419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28419)

```diff
-       return as(ss) ? `frame.${Ms}` : qs
+       return os(ss) ? `frame.${Cs}` : ts
```

#### 4276. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28423` → after: `L29028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29028) · [Before (L28423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28423)

```diff
-       return as(ss) ? "scene.vEyePosition" : "vEyePosition"
+       return os(ss) ? "scene.vEyePosition" : "vEyePosition"
```

#### 4277. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28427` → after: `L29032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29032) · [Before (L28427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28427)

```diff
-       return as(ss) ? "mesh.visibility" : "visibility"
+       return os(ss) ? "mesh.visibility" : "visibility"
```

#### 4278. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28431` → after: `L29036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29036) · [Before (L28431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28431)

```diff
-       return as(ss) ? "fragmentInputs.position" : "gl_FragCoord"
+       return os(ss) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 4279. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28435` → after: `L29040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29040) · [Before (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28435)

```diff
-       return as(ss) ? "fragmentOutputs.color" : "gl_FragColor"
+       return os(ss) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 4280. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28439` → after: `L29044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29044) · [Before (L28439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28439)

```diff
-       return as(ss) ? `dpdx(${Ms})` : `dFdx(${Ms})`
+       return os(ss) ? `dpdx(${Cs})` : `dFdx(${Cs})`
```

#### 4281. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28443` → after: `L29048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29048) · [Before (L28443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28443)

```diff
-       return as(ss) ? `dpdy(${Ms})` : `dFdy(${Ms})`
+       return os(ss) ? `dpdy(${Cs})` : `dFdy(${Cs})`
```

#### 4282. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28447` → after: `L29052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29052) · [Before (L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28447)

```diff
-       return as(ss) ? `inverseSqrt(${Ms})` : `inversesqrt(${Ms})`
+       return os(ss) ? `inverseSqrt(${Cs})` : `inversesqrt(${Cs})`
```

#### 4283. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28451` → after: `L29056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29056) · [Before (L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28451)

```diff
-       return as(ss) ? `select(${Ps}, ${qs}, ${Ms})` : `((${Ms}) ? (${qs}) : (${Ps}))`
+       return os(ss) ? `select(${ks}, ${ts}, ${Cs})` : `((${Cs}) ? (${ts}) : (${ks}))`
```

#### 4284. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28455` → after: `L29060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29060) · [Before (L28455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28455)

```diff
-       return as(ss) ? `((${Ms}) - (${qs}) * floor((${Ms}) / (${qs})))` : `mod(${Ms}, ${qs})`
+       return os(ss) ? `((${Cs}) - (${ts}) * floor((${Cs}) / (${ts})))` : `mod(${Cs}, ${ts})`
```

#### 4285. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28459` → after: `L29064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29064) · [Before (L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28459)

```diff
-       return as(ss) ? `${Ms} = vec4f(${qs}, ${Ms}.a);` : `${Ms}.rgb = ${qs};`
+       return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.a);` : `${Cs}.rgb = ${ts};`
```

#### 4286. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28463` → after: `L29068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29068) · [Before (L28463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28463)

```diff
-       return as(ss) ? `${Ms} = vec4f(${Ms}.rgb * (${qs}), ${Ms}.a);` : `${Ms}.rgb *= ${qs};`
+       return os(ss) ? `${Cs} = vec4f(${Cs}.rgb * (${ts}), ${Cs}.a);` : `${Cs}.rgb *= ${ts};`
```

#### 4287. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28467` → after: `L29072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29072) · [Before (L28467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28467)

```diff
-       return as(ss) ? `${Ms} = vec4f(${qs}, ${Ms}.w);` : `${Ms}.xyz = ${qs};`
+       return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.w);` : `${Cs}.xyz = ${ts};`
```

#### 4288. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28470` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29075) · [Before (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28470)

```diff
-   40464: (ss, Ms, qs) => {
+   40502: (ss, Cs, ts) => {
```

#### 4289. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28472-L28474` → after: `L29077-L29079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29077-L29079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29077-L29079) · [Before (L28472-L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28472-L28474)

```diff
-       c: () => Ys,
-       e: () => as,
-       g: () => bs
+       e: () => Es,
+       g: () => os,
+       j: () => Ps
```

#### 4290. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28476` → after: `L29081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29081) · [Before (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28476)

```diff
-     var Ps = qs(40439);
+     var ks = ts(40486);
```

#### 4291. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28479` → after: `L29084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29084) · [Before (L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28479)

```diff
-     function as(ss) {
+     function os(ss) {
```

#### 4292. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28481` → after: `L29086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29086) · [Before (L28481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28481)

```diff
-       return null !== (Ms = ss.vertexCount) && void 0 !== Ms ? Ms : ss.vertices.byteLength / (0, Ps.h)(ss.usesAtlas)
+       return null !== (Cs = ss.vertexCount) && void 0 !== Cs ? Cs : ss.vertices.byteLength / (0, ks.h)(ss.usesAtlas)
```

#### 4293. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28489` → after: `L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29094) · [Before (L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28489)

```diff
-   40456: (ss, Ms, qs) => {
+   40500: (ss, Cs, ts) => {
```

#### 4294. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28491-L28492` → after: `L29096-L29097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29096-L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29096-L29097) · [Before (L28491-L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28491-L28492)

```diff
-       d: () => vs,
-       f: () => gs
+       b: () => zs,
+       e: () => Os
```

#### 4295. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28495` → after: `L29100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29100) · [Before (L28495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28495)

```diff
-     let as = 0;
+     let os = 0;
```

#### 4296. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28504` → after: `L29109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29109) · [Before (L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28504)

```diff
-       (null !== (Ms = null === (qs = ss.getBuffer()) || void 0 === qs ? void 0 : qs.capacity) && void 0 !== Ms ? Ms : 0) > 0 && (Ps.add(ss), 0 === as ? bs(ss, null) : Ys.add(ss))
+       (null !== (Cs = null === (ts = ss.getBuffer()) || void 0 === ts ? void 0 : ts.capacity) && void 0 !== Cs ? Cs : 0) > 0 && (ks.add(ss), 0 === os ? Ps(ss, null) : Es.add(ss))
```

#### 4297. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28508` → after: `L29113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29113) · [Before (L28508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28508)

```diff
-       as++;
+       os++;
```

#### 4298. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28511-L28513` → after: `L29116-L29118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29116-L29118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29116-L29118) · [Before (L28511-L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28511-L28513)

```diff
-           for (const as of ss) {
-             const ss = as.geometry;
-             for (const as of Object.values(null !== (qs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== qs ? qs : {})) {
+           for (const os of ss) {
+             const ss = os.geometry;
+             for (const os of Object.values(null !== (ts = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== ts ? ts : {})) {
```

#### 4299. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28515` → after: `L29120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29120) · [Before (L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28515)

```diff
-               const ss = as.getWrapperBuffer();
+               const ss = os.getWrapperBuffer();
```

#### 4300. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28523` → after: `L29128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29128) · [Before (L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28523)

```diff
-         if (Ms && (Ms = !1, as--, 0 === as)) {
+         if (Cs && (Cs = !1, os--, 0 === os)) {
```

#### 4301. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28538` → after: `L29143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29143) · [Before (L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28538)

```diff
-   40470: (ss, Ms, qs) => {
+   40506: (ss, Cs, ts) => {
```

#### 4302. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28540-L28542` → after: `L29145-L29149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29145-L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29145-L29149) · [Before (L28540-L28542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28540-L28542)

```diff
-       c: () => bs,
-       f: () => Ys,
-       h: () => vs,
+       b: () => Ps,
+       d: () => Es,
+       e: () => zs,
+       g: () => ks,
+       j: () => Os,
```

#### 4303. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28544-L28546` → after: `L29151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29151) · [Before (L28544-L28546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28544-L28546)

```diff
-       n: () => gs,
-       r: () => as,
-       v: () => Fs
+       l: () => hs
```

#### 4304. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28549` → after: `L29154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29154) · [Before (L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28549)

```diff
-       as = [0, 2, 4, 1, 3, 5, 0, 2],
+       os = [0, 2, 4, 1, 3, 5, 0, 2],
```

#### 4305. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28552-L28554` → after: `L29157-L29159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29157-L29159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29157-L29159) · [Before (L28552-L28554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28552-L28554)

```diff
-     for (let zs = Ys; zs < as.length; zs++)
-       if (as[zs] !== as[zs - Ys]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const gs = as.length + 1,
+     for (let ps = Es; ps < os.length; ps++)
+       if (os[ps] !== os[ps - Es]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const Os = os.length + 1,
```

#### 4306. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28557` → after: `L29162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29162) · [Before (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28557)

```diff
-         for (let Ms = 0; Ms < Ys; Ms++) ss[as[Ms]] = Ms;
+         for (let Cs = 0; Cs < Es; Cs++) ss[os[Cs]] = Cs;
```

#### 4307. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28565` → after: `L29170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29170) · [Before (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28565)

```diff
-   40519: (ss, Ms, qs) => {
+   40562: (ss, Cs, ts) => {
```

#### 4308. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28567-L28568` → after: `L29172-L29173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29172-L29173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29172-L29173) · [Before (L28567-L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28567-L28568)

```diff
-       b: () => gs,
-       c: () => Ps
+       c: () => Os,
+       f: () => ks
```

#### 4309. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28572-L28573` → after: `L29177-L29178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29177-L29178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29177-L29178) · [Before (L28572-L28573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28572-L28573)

```diff
-     function as(ss) {
-       for (const as of null !== (Ms = ss._drawWrappers) && void 0 !== Ms ? Ms : []) {
+     function os(ss) {
+       for (const os of null !== (Cs = ss._drawWrappers) && void 0 !== Cs ? Cs : []) {
```

#### 4310. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28575` → after: `L29180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29180) · [Before (L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28575)

```diff
-         if (as) as._wasPreviouslyReady = !1, null === (qs = as.defines) || void 0 === qs || null === (Ps = qs.markAsMiscDirty) || void 0 === Ps || Ps.call(qs)
+         if (os) os._wasPreviouslyReady = !1, null === (ts = os.defines) || void 0 === ts || null === (ks = ts.markAsMiscDirty) || void 0 === ks || ks.call(ts)
```

#### 4311. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28580` → after: `L29185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29185) · [Before (L28580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28580)

```diff
-       for (const qs of null !== (Ms = ss.iH) && void 0 !== Ms ? Ms : []) {
+       for (const ts of null !== (Cs = ss.sK) && void 0 !== Cs ? Cs : []) {
```

#### 4312. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28582-L28583` → after: `L29187-L29188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29187-L29188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29187-L29188) · [Before (L28582-L28583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28582-L28583)

```diff
-         const ss = qs.rB();
-         ss && Ps.has(ss) && as(qs)
+         const ss = ts.qH();
+         ss && ks.has(ss) && os(ts)
```

#### 4313. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28597` → after: `L29202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29202) · [Before (L28597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28597)

```diff
-           if (Ms.WK()) {
+           if (Cs.gR()) {
```

#### 4314. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28612` → after: `L29217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29217) · [Before (L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28612)

```diff
-   40855: (ss, Ms, qs) => {
+   40891: (ss, Cs, ts) => {
```

#### 4315. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28615` → after: `L29220-L29221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29220-L29221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29220-L29221) · [Before (L28615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28615)

```diff
-       g: () => Qs,
+       e: () => us,
+       h: () => Ss,
```

#### 4316. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28617-L28618` → after: `L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29223) · [Before (L28617-L28618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28617-L28618)

```diff
-       n: () => is,
-       r: () => Gs
+       l: () => Xs
```

#### 4317. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28620-L28629` → after: `L29225-L29234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29225-L29234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29225-L29234) · [Before (L28620-L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28620-L28629)

```diff
-     var Ps = qs(40862),
-       as = qs(40868),
-       Ys = qs(40877),
-       bs = qs(40880),
-       gs = qs(40348),
-       vs = qs(40248),
-       Fs = qs(40260),
-       zs = qs(40499),
-       Xs = qs(40883),
-       ds = qs(40267);
+     var ks = ts(40893),
+       os = ts(40896),
+       Es = ts(40899),
+       Ps = ts(40902),
+       Os = ts(40407),
+       zs = ts(40317),
+       hs = ts(40328),
+       ps = ts(40544),
+       xs = ts(40909),
+       Ds = ts(40335);
```

#### 4318. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28632` → after: `L29237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29237) · [Before (L28632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28632)

```diff
-         this.Wd = ss, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = Ws(ss, "base … [truncated]
+         this.mD = ss, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = ns(ss, "base … [truncated]
```

#### 4319. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28634` → after: `L29239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29239) · [Before (L28634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28634)

```diff
-       aqs(ss) {
+       fts(ss) {
```

#### 4320. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28636-L28637` → after: `L29241-L29242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29241-L29242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29241-L29242) · [Before (L28636-L28637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28636-L28637)

```diff
-         const Ms = this.Wd.MX.WO(ss);
-         "atlasLayer" === ts(Ms) && (0, gs.s)(this.Wd.OX).add(Ms.wMs);
+         const Cs = this.mD.gx.iH(ss);
+         "atlasLayer" === ws(Cs) && (0, Os.A)(this.mD.CD).add(Cs.sts);
```

#### 4321. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28639-L28642` → after: `L29244-L29247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29244-L29247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29244-L29247) · [Before (L28639-L28642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28639-L28642)

```diff
-           var qs = ss.Wd.MX.WO(Ms);
-           if (qs.EO) {
-             var Ps = qs.EO;
-             return ss._renderMatToTerrainID.has(Ps) || ((0, ds.i)(Ps), ss._renderMatToTerrainID.set(Ps, ss._idCounter++), Zs.add(Ps)), ss._renderMatToTerrainID.get(Ps)
+           var ts = ss.mD.gx.iH(Cs);
+           if (ts.rH) {
+             var ks = ts.rH;
+             return ss._renderMatToTerrainID.has(ks) || ((0, Ds.g)(ks), ss._renderMatToTerrainID.set(ks, ss._idCounter++), As.add(ks)), ss._renderMatToTerrainID.get(ks)
```

#### 4322. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28644-L28646` → after: `L29249-L29251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29249-L29251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29249-L29251) · [Before (L28644-L28646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28644-L28646)

```diff
-           if (qs.CMs.length) {
-             var as = qs.CMs[0];
-             return (as = (0, zs.h)(ss.Wd, qs, as)) in ss._texURLtoTerrainID || (ss._texURLtoTerrainID[as] = ss._idCounter++), ss._texURLtoTerrainID[as]
+           if (ts.dCs.length) {
+             var os = ts.dCs[0];
+             return (os = (0, ps.h)(ss.mD, ts, os)) in ss._texURLtoTerrainID || (ss._texURLtoTerrainID[os] = ss._idCounter++), ss._texURLtoTerrainID[os]
```

#### 4323. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28653` → after: `L29258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29258) · [Before (L28653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28653)

```diff
-               Wd: qs
+               mD: ts
```

#### 4324. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28655-L28657` → after: `L29260-L29262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29260-L29262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29260-L29262) · [Before (L28655-L28657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28655-L28657)

```diff
-             var Ys = qs.MX.WO(Ms);
-             if (Ys.EO) return Ys.EO;
-             if (0 === Ys.CMs.length) {
+             var Es = ts.gx.iH(Cs);
+             if (Es.rH) return Es.rH;
+             if (0 === Es.dCs.length) {
```

#### 4325. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28660` → after: `L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29265) · [Before (L28660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28660)

```diff
-                 (0, vs.mb)(ss, {
+                 (0, zs.ub)(ss, {
```

#### 4326. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28667-L28674` → after: `L29272-L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29272-L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29272-L29279) · [Before (L28667-L28674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28667-L28674)

```diff
-               const Ms = Ys.CMs,
-                 bs = Ys.wMs >= 0,
-                 gs = bs && (0, zs.i)(qs, Ys),
-                 Fs = !!Ys.hMs,
-                 ds = !gs && !Fs && (Ys.eMs || bs && Ms.some((ss => qs.MX.zqs(ss)))),
-                 os = Ms.map((ss => Qs(ss, qs.OX.mO, ds))),
-                 Bs = gs ? vs.q.opaque : ds ? vs.q.alphaTest : null;
-               (0, vs.mb)(ss, {
+               const Cs = Es.dCs,
+                 Ps = Es.sts >= 0,
+                 Os = Ps && (0, ps.k)(ts, Es),
+                 hs = !!Es.NCs,
+                 Ds = !Os && !hs && (Es.eCs || Ps && Cs.some((ss => ts.gx.nts(ss)))),
+                 qs = Cs.map((ss => us(ss, ts.CD.fT, Ds))),
+                 fs = Os ? zs.s.opaque : Ds ? zs.s.alphaTest : null;
+               (0, zs.ub)(ss, {
```

#### 4327. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28683` → after: `L29288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29288) · [Before (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28683)

```diff
-                 QJ: Os
+                 yT: Hs
```

#### 4328. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28689-L28690` → after: `L29294-L29295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29294-L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29294-L29295) · [Before (L28689-L28690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28689-L28690)

```diff
-                   pixels: null !== (is = Ys.rMs) && void 0 !== is ? is : null,
-                   layerWidth: null !== (Ds = Ys.jMs) && void 0 !== Ds ? Ds : null
+                   pixels: null !== (Ts = Es.kts) && void 0 !== Ts ? Ts : null,
+                   layerWidth: null !== (Ms = Es.ots) && void 0 !== Ms ? Ms : null
```

#### 4329. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28692-L28693` → after: `L29297-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29297-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29297-L29298) · [Before (L28692-L28693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28692-L28693)

```diff
-                 (0, vs.t)(ss, as.l, (0, Xs.i)(Ps, os, Os, qs.OX.DO(), !0))
-               } else Os && (0, vs.t)(ss, Ps.b, (0, Ps.e)(Os[0] + 1, Os[2]))
+                 (0, zs.w)(ss, os.g, (0, xs.k)(ks, qs, Hs, ts.CD.RH(), !0))
+               } else Hs && (0, zs.w)(ss, ks.d, (0, ks.k)(Hs[0] + 1, Hs[2]))
```

#### 4330. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28696` → after: `L29301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29301) · [Before (L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28696)

```diff
-               return Bs(ss) || !ss.EO && ss.CMs.length > 0 && !!ss.hMs && !!ss.NMs
+               return fs(ss) || !ss.rH && ss.dCs.length > 0 && !!ss.NCs && !!ss.mCs
```

#### 4331. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28709` → after: `L29314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29314) · [Before (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28709)

```diff
-         return (0, vs.eb)(this._terrainIDtoMatObject[ss])
+         return (0, zs.kb)(this._terrainIDtoMatObject[ss])
```

#### 4332. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28712-L28714` → after: `L29317-L29319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29317-L29319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29317-L29319) · [Before (L28712-L28714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28712-L28714)

```diff
-         const Ms = (0, vs.eb)(ss).diffuseTexture;
-         Ms.mirror && (Ms.mirror.hasAlpha = !0), Ms.hasAlpha = !0, (0, ds.T)(ss, {
-           transparencyMode: vs.q.alphaTest,
+         const Cs = (0, zs.kb)(ss).diffuseTexture;
+         Cs.mirror && (Cs.mirror.hasAlpha = !0), Cs.hasAlpha = !0, (0, Ds.Z)(ss, {
+           transparencyMode: zs.s.alphaTest,
```

#### 4333. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28721` → after: `L29326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29326) · [Before (L28721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28721)

```diff
-       return !ss.EO && 0 === ss.CMs.length && ss.alpha > 0 && ss.alpha < 1
+       return !ss.rH && 0 === ss.dCs.length && ss.alpha > 0 && ss.alpha < 1
```

#### 4334. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28731` → after: `L29336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29336) · [Before (L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28731)

```diff
-       return ss.uMs ? ss.wMs >= 0 ? "atlasLayer" : "ownMaterial" : null
+       return ss.jCs ? ss.sts >= 0 ? "atlasLayer" : "ownMaterial" : null
```

#### 4335. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28744` → after: `L29349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29349) · [Before (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28744)

```diff
-       return (0, Fs.z)(Ms, {
+       return (0, hs.u)(Cs, {
```

#### 4336. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28748` → after: `L29353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29353) · [Before (L28748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28748)

```diff
-         samplingMode: Fs.k.nearestNearestMipLinear,
+         samplingMode: hs.h.nearestNearestMipLinear,
```

#### 4337. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28758-L28760` → after: `L29363-L29365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29363-L29365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29363-L29365) · [Before (L28758-L28760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28758-L28760)

```diff
-         OX: as
-       } = ss, gs = (0, vs.u)(Ms, as.mO);
-       (0, vs.mb)(gs, ds.e), null === qs || void 0 === qs || qs(gs);
+         CD: os
+       } = ss, Os = (0, zs.y)(Cs, os.fT);
+       (0, zs.ub)(Os, Ds.e), null === ts || void 0 === ts || ts(Os);
```

#### 4338. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28762` → after: `L29367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29367) · [Before (L28762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28762)

```diff
-       return Ps && Ds.add(Fs), (0, vs.t)(gs, bs.i, (0, bs.l)(as, Fs, Ps)), (0, Ys.f)(gs, (0, zs.e)(ss)), (0, ds.r)(Fs), Fs
+       return ks && Ms.add(hs), (0, zs.w)(Os, Ps.g, (0, Ps.j)(os, hs, ks)), (0, Es.e)(Os, (0, ps.d)(ss)), (0, Ds.l)(hs), hs
```

#### 4339. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28765` → after: `L29370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29370) · [Before (L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28765)

```diff
-   40430: (ss, Ms, qs) => {
+   40482: (ss, Cs, ts) => {
```

#### 4340. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28767-L28768` → after: `L29372-L29373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29372-L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29372-L29373) · [Before (L28767-L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28767-L28768)

```diff
-       d: () => ts,
-       h: () => vs
+       e: () => ws,
+       g: () => zs
```

#### 4341. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28770-L28774` → after: `L29375-L29379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29375-L29379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29375-L29379) · [Before (L28770-L28774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28770-L28774)

```diff
-     var Ps = qs(4575),
-       as = qs(40439),
-       Ys = qs(40445),
-       bs = qs(40447),
-       gs = qs(40456);
+     var ks = ts(4650),
+       os = ts(40486),
+       Es = ts(40488),
+       Ps = ts(40494),
+       Os = ts(40500);
```

#### 4342. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28782` → after: `L29387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29387) · [Before (L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28782)

```diff
-       const Ps = ss.hB(),
+       const ks = ss.zH(),
```

#### 4343. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28784` → after: `L29389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29389) · [Before (L28784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28784)

```diff
-           buffer: as,
+           buffer: os,
```

#### 4344. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28790` → after: `L29395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29395) · [Before (L28790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28790)

```diff
-             as = (0, Ys.c)(new Uint32Array(6 * Ps), Ps),
+             os = (0, Es.f)(new Uint32Array(6 * ks), ks),
```

#### 4345. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28792-L28793` → after: `L29397-L29398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29397-L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29397-L29398) · [Before (L28792-L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28792-L28793)

```diff
-               buffer: ss.createIndexBuffer(as, !1, "terrainQuadIndices"),
-               indices: as
+               buffer: ss.createIndexBuffer(os, !1, "terrainQuadIndices"),
+               indices: os
```

#### 4346. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28795` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29400) · [Before (L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28795)

```diff
-           return qs ? ss._releaseBuffer(qs.buffer) : ss.eB.addOnce((() => {
+           return ts ? ss._releaseBuffer(ts.buffer) : ss.OH.addOnce((() => {
```

#### 4347. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28797` → after: `L29402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29402) · [Before (L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28797)

```diff
-           })), Xs.set(ss, bs), ds.set(bs.buffer, as), bs
+           })), xs.set(ss, Ps), Ds.set(Ps.buffer, os), Ps
```

#### 4348. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28801` → after: `L29406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29406) · [Before (L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28801)

```diff
-       vs !== as && (as.references++, vs && Ps._releaseBuffer(vs)), ss.geometry.setIndexBuffer(as, Ms, qs, as.is32Bits), Bs(gs, bs, qs)
+       zs !== os && (os.references++, zs && ks._releaseBuffer(zs)), ss.geometry.setIndexBuffer(os, Cs, ts, os.is32Bits), fs(Os, Ps, ts)
```

#### 4349. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28822` → after: `L29427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29427) · [Before (L28822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28822)

```diff
-         this.terrainMatManager = ss, this.babylon = Ms, this.bX = qs, this.releasesCpuCopies = Ps
+         this.terrainMatManager = ss, this.babylon = Cs, this.Zx = ts, this.releasesCpuCopies = ks
```

#### 4350. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28828` → after: `L29433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29433) · [Before (L28828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28828)

```diff
-             qs && (0, gs.f)(qs.getWrapperBuffer())
+             ts && (0, Os.e)(ts.getWrapperBuffer())
```

#### 4351. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28834` → after: `L29439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29439) · [Before (L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28834)

```diff
-           uB: Ms
+           pH: Cs
```

#### 4352. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28836` → after: `L29441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29441) · [Before (L28836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28836)

```diff
-           bX: qs
+           Zx: ts
```

#### 4353. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28845` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29450) · [Before (L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28845)

```diff
-           VB: zs,
+           xH: ps,
```

#### 4354. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L28849-L28850` → after: `L29454-L29455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R29454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L29454-L29455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L29454-L29455) · [Before (L28849-L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L28849-L28850)

```diff
-         ss.wB || console.warn(`assignMeshData: chunk mesh "${ss.name}" missing doNotSyncBoundingInfo`), ss.name = `chunk_${zs}_${Xs}`;
-         const os = (0, as.h)(gs),
+         ss.DH || console.warn(`assignMeshData: chunk mesh "${ss.name}" missing doNotSyncBoundingInfo`), ss.name = `chunk_${ps}_${xs}`;
+         const qs = (0, os.h)(Os),
```
