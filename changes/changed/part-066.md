# Changed — Bundle Modifications Report (Part 066 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `66 / 80` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1135 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4010-L4011` → after: `L4041-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4041-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4041-L4042) · [Before (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4010-L4011)

```diff
-       vop(pp, op, gp, Zp, Tp) {
-         return 1 === this.api.queries.terrainBlocked(Zp, pp, op, gp, CT(null !== Tp && void 0 !== Tp ? Tp : null))
+       EJD(DD, JD, FD, kD, sD) {
+         return 1 === this.api.queries.terrainBlocked(kD, DD, JD, FD, qs(null !== sD && void 0 !== sD ? sD : null))
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4029` → after: `L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4060) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4029)

```diff
-         return this.chunks.SO(pp, op, gp)
+         return this.chunks.az(DD, JD, FD)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4035` → after: `L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4066) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4035)

```diff
-         return 1 === Zp ? Op : Op.rate(Zp)
+         return 1 === kD ? xD : xD.rate(kD)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4042` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4073) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4042)

```diff
-         (0, IZ.g)(pp)
+         (0, uk.f)(DD)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4045` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4076) · [Before (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4045)

```diff
-         (0, lZ.e)(pp)
+         (0, pk.d)(DD)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4050-L4053` → after: `L4081-L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4081-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4081-L4084) · [Before (L4050-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4050-L4053)

```diff
-         if (!Op) return sZ.e;
-         const Dp = null === gp || void 0 === gp ? void 0 : gp.wp,
-           ap = null !== (Tp = null === gp || void 0 === gp ? void 0 : gp.maxHearDist) && void 0 !== Tp ? Tp : Kg.e,
-           Bp = null !== (zp = null === gp || void 0 === gp ? void 0 : gp.refDistance) && void 0 !== zp ? zp : Kg.g;
+         if (!xD) return mk.c;
+         const dD = null === FD || void 0 === FD ? void 0 : FD.ss,
+           uD = null !== (sD = null === FD || void 0 === FD ? void 0 : FD.maxHearDist) && void 0 !== sD ? sD : QF.c,
+           pD = null !== (UD = null === FD || void 0 === FD ? void 0 : FD.refDistance) && void 0 !== UD ? UD : QF.e;
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4059` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4090) · [Before (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4059)

```diff
-             if (!this.api.readPosition(pp, TT)) return sZ.e;
+             if (!this.api.readPosition(DD, ts)) return mk.c;
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4069-L4070` → after: `L4100-L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4100-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4100-L4101) · [Before (L4069-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4069-L4070)

```diff
-           if (0 === Cp.u.viewProj(pp, 0, 3) && 0 === Cp.u.viewProj(pp, 0, 7) && 0 === Cp.u.viewProj(pp, 0, 11)) return null;
-           for (let op = 0; op < 3; op++) zT[op] = Cp.u.eye(pp, 0, op)
+           if (0 === hD.y.viewProj(DD, 0, 3) && 0 === hD.y.viewProj(DD, 0, 7) && 0 === hD.y.viewProj(DD, 0, 11)) return null;
+           for (let JD = 0; JD < 3; JD++) es[JD] = hD.y.eye(DD, 0, JD)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4072` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4103) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4072)

```diff
-         return Number.isFinite(zT[0] + zT[1] + zT[2]) ? zT : null
+         return Number.isFinite(es[0] + es[1] + es[2]) ? es : null
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4075` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4106) · [Before (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4075)

```diff
-         if (!Number.isInteger(Zp) || Zp < 0 || Zp > 65535) throw new Error(`Invalid block id ${Zp}`);
+         if (!Number.isInteger(kD) || kD < 0 || kD > 65535) throw new Error(`Invalid block id ${kD}`);
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4081` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4112) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4081)

```diff
-         if (1 === this.api.queries.Nl(Tp, zp, Op, Zp)) {
+         if (1 === this.api.queries.jt(sD, UD, xD, kD)) {
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4110` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4144) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4110)

```diff
-                 look: Cp.Vb.FlatOnTop,
+                 look: hD.dc.FlatOnTop,
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4113` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4147) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4113)

```diff
-                 look: Cp.Vb.FlatOpaque,
+                 look: hD.dc.FlatOpaque,
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4116` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4150) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4116)

```diff
-                 look: Cp.Vb.Flat,
+                 look: hD.dc.Flat,
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4121` → after: `L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4155) · [Before (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4121)

```diff
-                 look: Cp.Vb.Chevrons, colour: [...BZ(pp.colour), pp.alpha]
+                 look: hD.dc.Chevrons, colour: [...dk(DD.colour), DD.alpha]
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4125` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4159) · [Before (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4125)

```diff
-                 look: Cp.Vb.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: hD.dc.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4137` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4171) · [Before (L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4137)

```diff
-             const op = null !== (Dp = pp.uvs) && void 0 !== Dp ? Dp : [];
+             const JD = null !== (dD = DD.uvs) && void 0 !== dD ? dD : [];
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4140` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4174) · [Before (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4140)

```diff
-               Op.setFloat32(4 * (3 * gp + pp), null !== (ap = op[pp]) && void 0 !== ap ? ap : 0, !0)
+               xD.setFloat32(4 * (3 * FD + DD), null !== (uD = JD[DD]) && void 0 !== uD ? uD : 0, !0)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4145-L4146` → after: `L4179-L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4179-L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4179-L4180) · [Before (L4145-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4145-L4146)

```diff
-         }(pp, (0, tg.g)(op));
-         return (0, Cp.ye)(Tp, 0, Zp, zp, Op, gp, Dp, pp.indices.length, ap) && this.liveMeshes.add(Zp), Zp
+         }(DD, (0, PF.j)(JD));
+         return (0, hD.Ve)(sD, 0, kD, UD, xD, FD, dD, DD.indices.length, uD) && this.liveMeshes.add(kD), kD
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4153-L4155` → after: `L4187-L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4187-L4189) · [Before (L4153-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4153-L4155)

```diff
-         op.anchor && (Tp |= Cp.Xb.Anchor, BT[0] = op.anchor[0], BT[1] = op.anchor[1], BT[2] = op.anchor[2]), void 0 !== op.visible && (Tp |= Cp.Xb.Visible), op.uvOffset && (Tp |= Cp.Xb.UvOffset, IT[0] = op.uvOffset[0], IT[1] = op.uvOffset[1]);
-         const zp = null !== (gp = op.visibility) && void 0 !== gp ? gp : 1;
-         void 0 !== op.visibility && (Tp |= Cp.Xb.Visibility), op.scale && (Tp |= Cp.Xb.Scale, lT[0] = op.scale[0], lT[1] = op.scale[1], lT[2] = op.scale[2]), 0 !== Tp && (0, Cp.Be)(Zp, 0, pp, Tp, op.visible ? 1 : 0, BT, IT, zp, lT)
+         JD.anchor && (sD |= hD.gc.Anchor, Gs[0] = JD.anchor[0], Gs[1] = JD.anchor[1], Gs[2] = JD.anchor[2]), void 0 !== JD.visible && (sD |= hD.gc.Visible), JD.uvOffset && (sD |= hD.gc.UvOffset, Bs[0] = JD.uvOffset[0], Bs[1] = JD.uvOffset[1]);
+         const UD = null !== (FD = JD.visibility) && void 0 !== FD ? FD : 1;
+         void 0 !== JD.visibility && (sD |= hD.gc.Visibility), JD.scale && (sD |= hD.gc.Scale, Ls[0] = JD.scale[0], Ls[1] = JD.scale[1], Ls[2] = JD.scale[2]), 0 !== sD && (0, hD.$e)(kD, 0, DD, sD, JD.visible ? 1 : 0, Gs, Bs, UD, Ls)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4159` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4193) · [Before (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4159)

```diff
-         op && !(0, Cp.ze)(op, 0, pp) || this.liveMeshes.delete(pp)
+         JD && !(0, hD.Xe)(JD, 0, DD) || this.liveMeshes.delete(DD)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4214` → after: `L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4248) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4214)

```diff
-         const op = `${pp.colour} ${pp.alpha}`;
+         const JD = `${DD.colour} ${DD.alpha}`;
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4252` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4291) · [Before (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4252)

```diff
-         if (0 === pp.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
+         if (0 === DD.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4254` → after: `L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4293) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4254)

```diff
-         if (!op) return pp.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
+         if (!JD) return DD.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4256` → after: `L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4295) · [Before (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4256)

```diff
-         for (; gp < pp.length && (0, Cp.Me)(op, 0, pp[gp]);) gp++;
+         for (; FD < DD.length && (0, hD.if)(JD, 0, DD[FD]);) FD++;
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4260` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4299) · [Before (L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4260)

```diff
-           (Zp ? (0, Cp.Uf)(op, 0, Zp.width, Zp.alpha, 1, Zp.endAtSolidFace ? 1 : 0) : (0, Cp.Uf)(op, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (kD ? (0, hD.dg)(JD, 0, kD.width, kD.alpha, 1, kD.endAtSolidFace ? 1 : 0) : (0, hD.dg)(JD, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4263` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4302) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4263)

```diff
-         void 0 !== Tp && (0, Cp.Mf)(op, 0, null !== Tp && void 0 !== Tp ? Tp : 0, null === Tp ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== sD && (0, hD.Yf)(JD, 0, null !== sD && void 0 !== sD ? sD : 0, null === sD ? 1 : 0) && (this.pendingFar = void 0);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4265` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4304) · [Before (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4265)

```diff
-         void 0 !== zp && (0, Cp.be)(op, 0, zp.direction, zp.ms) && (this.pendingTurn = void 0)
+         void 0 !== UD && (0, hD.Be)(JD, 0, UD.direction, UD.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hD.hg)(JD, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4270` → after: `L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4309) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4270)

```diff
-         gp && Zp !== Cp.Sc && (0, Cp.ag)(gp, 0, Zp, op)
+         FD && kD !== hD.pd && (0, hD.jg)(FD, 0, kD, JD)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4275` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4314) · [Before (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4275)

```diff
-         gp && Zp !== Cp.Sc && iT(gp, Zp, op)
+         FD && kD !== hD.pd && Is(FD, kD, JD)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4291` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4330) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4291)

```diff
-         return op !== Cp.Sc && 1 === this.api.queries.entityInteractable(op)
+         return JD !== hD.pd && 1 === this.api.queries.entityInteractable(JD)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4304` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4343) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4304)

```diff
-           return null !== pp && void 0 !== pp ? pp : null
+           return null !== DD && void 0 !== DD ? DD : null
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4311` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4350) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4311)

```diff
-         return DT[0] = Cp.u.eye(pp, 0, 0), DT[1] = Cp.u.eye(pp, 0, 1), DT[2] = Cp.u.eye(pp, 0, 2), DT
+         return hs[0] = hD.y.eye(DD, 0, 0), hs[1] = hD.y.eye(DD, 0, 1), hs[2] = hD.y.eye(DD, 0, 2), hs
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4314` → after: `L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4353) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4314)

```diff
-         return Cp.u.cameraFar(this.api.apiView, 0)
+         return hD.y.cameraFar(this.api.apiView, 0)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4327` → after: `L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4366) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4327)

```diff
-         this.pendingTurn = op && !(0, Cp.be)(op, 0, pp.direction, pp.ms) ? pp : void 0
+         this.pendingTurn = JD && !(0, hD.Be)(JD, 0, DD.direction, DD.ms) ? DD : void 0
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4332` → after: `L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4371) · [Before (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4332)

```diff
-         op && gp !== Cp.Sc && (0, Cp.ee)(op, 0, gp)
+         JD && FD !== hD.pd && (0, hD.Fe)(JD, 0, FD)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4337-L4339` → after: `L4376-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4376-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4376-L4378) · [Before (L4337-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4337-L4339)

```diff
-         return null !== gp && oT(gp, 0, gT.c.Chat, (0, Rg.i)((0, gT.l)({
-           dD: pp,
-           VD: op
+         return null !== FD && us(FD, 0, ps.d.Chat, (0, SF.f)((0, ps.k)({
+           au: DD,
+           Ru: JD
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4351` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4390) · [Before (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4351)

```diff
-           Dp = Tp.SO(pp, op, gp),
+           dD = sD.az(DD, JD, FD),
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4354-L4355` → after: `L4393-L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4393-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4393-L4394) · [Before (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4354-L4355)

```diff
-           const [Zp, zp, Bp] = [pp - ap.x, op - ap.y, gp - ap.z], Ip = jT[Tp.SO(Zp, zp, Bp)], lp = null === Ip || void 0 === Ip ? void 0 : Ip.positions.some((pp => pp.id === Dp && pp.x === ap.x && pp.y === ap.y && pp.z === ap.z));
-           for (const pp of (lp && Ip ? Ip : ap.main).positions) Tp.SO(Zp + pp.x, zp + pp.y, Bp + pp.z) === pp.id && Op(Zp + pp.x, zp + pp.y, Bp + pp.z, 0, pp.id)
+           const [kD, UD, pD] = [DD - uD.x, JD - uD.y, FD - uD.z], zD = fs[sD.az(kD, UD, pD)], jD = null === zD || void 0 === zD ? void 0 : zD.positions.some((DD => DD.id === dD && DD.x === uD.x && DD.y === uD.y && DD.z === uD.z));
+           for (const DD of (jD && zD ? zD : uD.main).positions) sD.az(kD + DD.x, UD + DD.y, pD + DD.z) === DD.id && xD(kD + DD.x, UD + DD.y, pD + DD.z, 0, DD.id)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4361` → after: `L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4400) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4361)

```diff
-             Op(Zp, zp, Dp, lp.id, Tp.SO(Zp, zp, Dp))
+             xD(kD, UD, dD, jD.id, sD.az(kD, UD, dD))
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4365` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4404) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4365)

```diff
-           let ap = Tp.SO(pp, op + 1, gp);
+           let uD = sD.az(DD, JD + 1, FD);
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4377` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4416) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4377)

```diff
-         return 0 !== Tp && 0 !== zp && Zp.blockRootId(pp) === Zp.blockRootId(op) ? Op && gp !== zp ? zp : void 0 : 0 === zp || !Op && 0 !== gp ? Op ? 0 : void 0 : zp
+         return 0 !== sD && 0 !== UD && kD.blockRootId(DD) === kD.blockRootId(JD) ? xD && FD !== UD ? UD : void 0 : 0 === UD || !xD && 0 !== FD ? xD ? 0 : void 0 : UD
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4380` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4419) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4380)

```diff
-     const rT = Cp.oc + Cp.pc * Cp.sc.BYTES,
+     const Cs = hD.xc + hD.yc * hD.Jc.BYTES,
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4385-L4386` → after: `L4424-L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4424-L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4424-L4425) · [Before (L4385-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4385-L4386)

```diff
-         xD: 0,
-         kO: null,
+         xp: 0,
+         Bz: null,
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4390` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4429) · [Before (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4390)

```diff
-         get: () => () => Cp._c
+         get: () => () => hD.wd
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4402` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4441) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4402)

```diff
-         this.deps = pp, this.Fg = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Cp.pc), this.ids = new Uint16Array(Cp.pc), this.amounts = new Uint16Array(Cp.pc), this.attrRead = new Float64Array(Cp.pc).fill(-1 … [truncated]
+         this.deps = DD, this.Ys = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hD.yc), this.ids = new Uint16Array(hD.yc), this.amounts = new Uint16Array(hD.yc), this.attrRead = new Float64Array(hD.yc).fill(-1 … [truncated]
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4418` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4457) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4418)

```diff
-         return Number.isInteger(pp) && pp >= 0 && pp < this.len && 0 !== this.ids[pp] && null !== (op = this.facades[pp]) && void 0 !== op ? op : null
+         return Number.isInteger(DD) && DD >= 0 && DD < this.len && 0 !== this.ids[DD] && null !== (JD = this.facades[DD]) && void 0 !== JD ? JD : null
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4425` → after: `L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4464) · [Before (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4425)

```diff
-         for (let op = 0; op < Math.min(Cp.hd, this.len); op++) pp.push(this.slot(op));
+         for (let JD = 0; JD < Math.min(hD.Gd, this.len); JD++) DD.push(this.slot(JD));
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4430` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4469) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4430)

```diff
-         for (let op = 0; op < Math.min(Cp.hd - Cp.l, this.len); op++) 0 === this.ids[op] && pp++;
+         for (let JD = 0; JD < Math.min(hD.Gd - hD.i, this.len); JD++) 0 === this.ids[JD] && DD++;
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4435` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4474) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4435)

```diff
-         for (let Zp = 0; Zp < Math.min(Cp.hd, this.len); Zp++) {
+         for (let kD = 0; kD < Math.min(hD.Gd, this.len); kD++) {
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4438` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4477) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4438)

```diff
-           if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === pp) op += null !== (gp = Tp.amount) && void 0 !== gp ? gp : 1
+           if ((null === sD || void 0 === sD ? void 0 : sD.name) === DD) JD += null !== (FD = sD.amount) && void 0 !== FD ? FD : 1
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4444` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4483) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4444)

```diff
-         return null !== (op = this.instances[pp]) && void 0 !== op ? op : 0
+         return null !== (JD = this.instances[DD]) && void 0 !== JD ? JD : 0
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4465` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4504) · [Before (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4465)

```diff
-         this.Fg[0] = pp, this.Fg[1] = op, this.Fg[2] = gp, this.version++
+         this.Ys[0] = DD, this.Ys[1] = JD, this.Ys[2] = FD, this.version++
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4469-L4471` → after: `L4508-L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4508-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4508-L4510) · [Before (L4469-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4469-L4471)

```diff
-           op = Cp.u.inventoryViewPtr(pp, 0),
-           gp = Cp.u.inventoryVersion(pp, 0),
-           Zp = Cp.u.selectedSlot(pp, 0);
+           JD = hD.y.inventoryViewPtr(DD, 0),
+           FD = hD.y.inventoryVersion(DD, 0),
+           kD = hD.y.selectedSlot(DD, 0);
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4473` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4512) · [Before (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4473)

```diff
-         const Tp = Cp.u.slotIcon(pp, 0);
+         const sD = hD.y.slotIcon(DD, 0);
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4477` → after: `L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4516) · [Before (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4477)

```diff
-           Op = zp ? Math.min(zp.getUint32(0, !0), Cp.pc) : 0;
+           xD = UD ? Math.min(UD.getUint32(0, !0), hD.yc) : 0;
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4480-L4482` → after: `L4519-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4519-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4519-L4521) · [Before (L4480-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4480-L4482)

```diff
-         for (let ap = 0; ap < Cp.pc; ap++) {
-           const pp = Cp.oc + ap * Cp.sc.BYTES,
-             op = null !== zp && ap < Op ? Cp.sc.item(zp, pp) : 0;
+         for (let uD = 0; uD < hD.yc; uD++) {
+           const DD = hD.xc + uD * hD.Jc.BYTES,
+             JD = null !== UD && uD < xD ? hD.Jc.item(UD, DD) : 0;
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4487-L4488` → after: `L4526-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4526-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4526-L4527) · [Before (L4487-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4487-L4488)

```diff
-           const gp = Cp.sc.amount(zp, pp),
-             Zp = Cp.sc.attrVersion(zp, pp);
+           const FD = hD.Jc.amount(UD, DD),
+             kD = hD.Jc.attrVersion(UD, DD);
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4524` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4563) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4524)

```diff
-           ap += 8 + (0, jp.Fe)(op);
+           uD += 8 + (0, eD.ve)(JD);
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550-L4551` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4589-L4590) · [Before (L4550-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4550-L4551)

```diff
-           Dp = Op === Cp._c ? Cp.Eb : null !== (Tp = null === (zp = this.extras()) || void 0 === zp ? void 0 : zp[1]) && void 0 !== Tp ? Tp : Cp.Eb;
-         return this.settle(Op), Dp === Cp.Eb ? null : Dp
+           dD = xD === hD.wd ? hD.Tb : null !== (sD = null === (UD = this.extras()) || void 0 === UD ? void 0 : UD[1]) && void 0 !== sD ? sD : hD.Tb;
+         return this.settle(xD), dD === hD.Tb ? null : dD
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4578` → after: `L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4617) · [Before (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4578)

```diff
-         const Dp = zp === Cp._c ? null : this.extras();
+         const dD = UD === hD.wd ? null : this.extras();
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4582-L4583` → after: `L4621-L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4621-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4621-L4622) · [Before (L4582-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4582-L4583)

```diff
-             xD: pp,
-             kO: op === Cp.Eb ? null : op,
+             xp: DD,
+             Bz: JD === hD.Tb ? null : JD,
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4606` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4645) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4606)

```diff
-           if (Op.length > 1024) return zp(new Error(`The crafting station ${pp}'s name is over 1024 bytes`)), null;
+           if (xD.length > 1024) return UD(new Error(`The crafting station ${DD}'s name is over 1024 bytes`)), null;
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4612-L4613` → after: `L4651-L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4651-L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4651-L4652) · [Before (L4612-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4612-L4613)

```diff
-           ap = Tp.queries.craftingView(null !== (Zp = null === Op || void 0 === Op ? void 0 : Op.length) && void 0 !== Zp ? Zp : 0, Dp ? op : 0, Dp ? gp : 0);
-         return ap < Cp.ib.BYTES ? (Tp.reportCorruption(`crafting_view's answer of ${ap} bytes`), null) : Tp.memoryData(Tp.scratch(), ap, 1, "crafting_view's answer")
+           uD = sD.queries.craftingView(null !== (kD = null === xD || void 0 === xD ? void 0 : xD.length) && void 0 !== kD ? kD : 0, dD ? JD : 0, dD ? FD : 0);
+         return uD < hD.tb.BYTES ? (sD.reportCorruption(`crafting_view's answer of ${uD} bytes`), null) : sD.memoryData(sD.scratch(), uD, 1, "crafting_view's answer")
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4626-L4627` → after: `L4665-L4666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4665-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4665-L4666) · [Before (L4626-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4626-L4627)

```diff
-         if (pp === Cp.Zc)(0, pT.b)();
-         else if (pp !== Cp._c) {
+         if (DD === hD.vd)(0, ds.c)();
+         else if (DD !== hD.wd) {
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4630-L4631` → after: `L4669-L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4669-L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4669-L4670) · [Before (L4630-L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4630-L4631)

```diff
-             return (0, pT.b)(), (0, Cp.jg)(pp, op, gp)
-           }(op, 0, pp) || this.deps.onError(new Error(`Sync op ${pp}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, ds.c)(), (0, hD.vg)(DD, JD, FD)
+           }(JD, 0, DD) || this.deps.onError(new Error(`Sync op ${DD}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4633` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4672) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4633)

```diff
-         return this.stopped || this.refresh(), pp !== Cp._c
+         return this.stopped || this.refresh(), DD !== hD.wd
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4639-L4640` → after: `L4678-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4678-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4678-L4679) · [Before (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4639-L4640)

```diff
-       kT = new Uint8Array(0),
-       MT = 1.2 * Mg.e.Pb,
+       as = new Uint8Array(0),
+       Rs = 1.2 * VF.g.Fe,
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4648` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4687) · [Before (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4648)

```diff
-       return op || (WT.size >= 64 && WT.clear(), op = nT.encode(`{"emitRate":${pp}}`), WT.set(pp, op)), op
+       return JD || (vs.size >= 64 && vs.clear(), JD = Hs.encode(`{"emitRate":${DD}}`), vs.set(DD, JD)), JD
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4652` → after: `L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4691) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4652)

```diff
-       return Number.isFinite(pp) && pp > 0 ? pp : 0
+       return Number.isFinite(DD) && DD > 0 ? DD : 0
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4668` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4707) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4668)

```diff
-       return pp.length > Cp.sd.MaxOpts ? (gp(new Error(`${op}'s particle opts are over ${Cp.sd.MaxOpts} bytes of JSON`)), null) : pp
+       return DD.length > hD.Rd.MaxOpts ? (FD(new Error(`${JD}'s particle opts are over ${hD.Rd.MaxOpts} bytes of JSON`)), null) : DD
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4693-L4694` → after: `L4732-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4732-L4733) · [Before (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4693-L4694)

```diff
-           Tp = null !== (gp = op.half) && void 0 !== gp ? gp : LT;
-         if (!Zp || this.live >= Cp.sd.MaxLiveKeys || this.nextKey > Cp.sd.MaxKey || !wT(op.pos, Tp)) return uT;
+           sD = null !== (FD = JD.half) && void 0 !== FD ? FD : Ns;
+         if (!kD || this.live >= hD.Rd.MaxLiveKeys || this.nextKey > hD.Rd.MaxKey || !Os(JD.pos, sD)) return ws;
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4708-L4710` → after: `L4747-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4747-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4747-L4749) · [Before (L4708-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4708-L4710)

```diff
-               gravity: null !== (op = pp.gravity) && void 0 !== op ? op : LT,
-               dir1: null !== (gp = pp.dir1) && void 0 !== gp ? gp : JT,
-               dir2: null !== (Zp = pp.dir2) && void 0 !== Zp ? Zp : JT,
+               gravity: null !== (JD = DD.gravity) && void 0 !== JD ? JD : Ns,
+               dir1: null !== (FD = DD.dir1) && void 0 !== FD ? FD : Ms,
+               dir2: null !== (kD = DD.dir2) && void 0 !== kD ? kD : Ms,
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4716-L4717` → after: `L4755-L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4755-L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4755-L4756) · [Before (L4716-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4716-L4717)

```diff
-           Dp = pp.isLocal ? Cp.sd.Local : 0;
-         return Op && (0, Cp.df)(Zp, 0, zp, 0, Cp.sd.PresetNone, Dp, XT, mT, Op) ? (this.nextKey++, this.live++, this.started = !0, new xT(this, this.session, zp, pp, Tp)) : uT
+           dD = DD.isLocal ? hD.Rd.Local : 0;
+         return xD && (0, hD.Af)(kD, 0, UD, 0, hD.Rd.PresetNone, dD, os, gs, xD) ? (this.nextKey++, this.live++, this.started = !0, new As(this, this.session, UD, DD, sD)) : ws
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4729` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4768) · [Before (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4729)

```diff
-         Tp && (0, Cp.$e)(op, 0, 0, Cp.sd.PresetNone, Cp.sd.HasBox, 0, XT, mT, Tp)
+         sD && (0, hD.vf)(JD, 0, 0, hD.Rd.PresetNone, hD.Rd.HasBox, 0, os, gs, sD)
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4733-L4734` → after: `L4772-L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4772-L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4772-L4773) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4733-L4734)

```diff
-           Tp = Math.min(Math.floor(gp), Cp.sd.MaxBurst);
-         if (!Zp || !Object.hasOwn(Cp.$b, pp) || !(Tp > 0)) return;
+           sD = Math.min(Math.floor(FD), hD.Rd.MaxBurst);
+         if (!kD || !Object.hasOwn(hD.jc, DD) || !(sD > 0)) return;
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4737` → after: `L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4776) · [Before (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4737)

```diff
-         Number.isFinite(XT[0] + XT[1] + XT[2]) && (0, Cp.$e)(Zp, 0, 0, Cp.$b[pp], Cp.sd.HasBox, Tp, XT, mT, kT)
+         Number.isFinite(os[0] + os[1] + os[2]) && (0, hD.vf)(kD, 0, 0, hD.jc[DD], hD.Rd.HasBox, sD, os, gs, as)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4742` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4781) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4742)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !pp || (0, Cp.ef)(pp, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !DD || (0, hD.Bf)(DD, 0)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4752` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4791) · [Before (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4752)

```diff
-         gp && (0, Cp.ff)(gp, 0, op) && this.live--
+         FD && (0, hD.Df)(FD, 0, JD) && this.live--
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4769` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4808) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4769)

```diff
-           wT(pp, this.half) && (0, Cp.gf)(gp, 0, this.key, Cp.sd.HasBox, XT, mT, kT)
+           Os(DD, this.half) && (0, hD.Gf)(FD, 0, this.key, hD.Rd.HasBox, os, gs, as)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4775` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4814) · [Before (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4775)

```diff
-         op && gp !== this.rate && (0, Cp.gf)(op, 0, this.key, 0, LT, LT, cT(gp)) && (this.rate = gp, this.emitted ||= gp > 0)
+         JD && FD !== this.rate && (0, hD.Gf)(JD, 0, this.key, 0, Ns, Ns, Ps(FD)) && (this.rate = FD, this.emitted ||= FD > 0)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4779-L4780` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4818-L4819) · [Before (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4779-L4780)

```diff
-           gp = Math.min(Math.floor(pp), Cp.sd.MaxBurst);
-         op && gp > 0 && (0, Cp.$e)(op, 0, this.key, Cp.sd.PresetNone, 0, gp, LT, LT, kT) && (this.emitted = !0)
+           FD = Math.min(Math.floor(DD), hD.Rd.MaxBurst);
+         JD && FD > 0 && (0, hD.vf)(JD, 0, this.key, hD.Rd.PresetNone, 0, FD, Ns, Ns, as) && (this.emitted = !0)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4784` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4823) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4784)

```diff
-           Tp = Math.min(Math.floor(gp), Cp.sd.MaxPoints, Math.floor(op.length / 4));
+           sD = Math.min(Math.floor(FD), hD.Rd.MaxPoints, Math.floor(JD.length / 4));
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4786-L4787` → after: `L4825-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4825-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4825-L4826) · [Before (L4786-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4786-L4787)

```diff
-         const zp = new Uint8Array(op.buffer, op.byteOffset, Tp * Cp.sd.PointBytes);
-         (0, Cp.af)(Zp, 0, this.key, Tp, pp, zp) && (this.emitted = !0)
+         const UD = new Uint8Array(JD.buffer, JD.byteOffset, sD * hD.Rd.PointBytes);
+         (0, hD.wf)(kD, 0, this.key, sD, DD, UD) && (this.emitted = !0)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4796` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4835) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4796)

```diff
-         (0, Cp.gf)(gp, 0, this.key, 0, LT, LT, Zp)
+         (0, hD.Gf)(FD, 0, this.key, 0, Ns, Ns, kD)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4800` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4839) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4800)

```diff
-         this.stopped = !0, pp && (this.emitted ? (this.rate > 0 && (0, Cp.gf)(pp, 0, this.key, 0, LT, LT, cT(0)), setTimeout((() => {
+         this.stopped = !0, DD && (this.emitted ? (this.rate > 0 && (0, hD.Gf)(DD, 0, this.key, 0, Ns, Ns, Ps(0)), setTimeout((() => {
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4814` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4853) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4814)

```diff
-     const QT = EZ.v,
+     const DU = Ak.k,
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4825` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4864) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4825)

```diff
-         if (pp !== Cp.Sc && !Sp(Zp[zp])) {
+         if (DD !== hD.pd && !nD(kD[UD])) {
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4840` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4879) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4840)

```diff
-       return pp.length >= op ? pp : new Int32Array(Math.max(op, 2 * pp.length))
+       return DD.length >= JD ? DD : new Int32Array(Math.max(JD, 2 * DD.length))
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4852-L4854` → after: `L4891-L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4891-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4891-L4893) · [Before (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4852-L4854)

```diff
-         for (let pp = 0; pp + Cp.Mb.BYTES <= Dp;) {
-           const op = Cp.Mb.len(ap, pp);
-           Zp(Cp.Mb.serverId(ap, pp), fT(ap, pp, op)), pp += Cp.Mb.BYTES + (0, jp.Fe)(op)
+         for (let DD = 0; DD + hD._b.BYTES <= dD;) {
+           const JD = hD._b.len(uD, DD);
+           kD(hD._b.serverId(uD, DD), UU(uD, DD, JD)), DD += hD._b.BYTES + (0, eD.ve)(JD)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4862` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4901) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4862)

```diff
-       const Op = Cp.Mb.kind(pp, op),
+       const xD = hD._b.kind(DD, JD),
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4865-L4869` → after: `L4904-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4904-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4904-L4908) · [Before (L4865-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4865-L4869)

```diff
-       const ap = Cp.Mb.variation(pp, op),
-         Bp = Cp.Mb.pose(pp, op),
-         Ip = Cp.Mb.meta(pp, op),
-         lp = Cp.Mb.mesh(pp, op),
-         bp = 0 !== (Cp.Mb.flags(pp, op) & Cp.Lb.HasOpts),
+       const uD = hD._b.variation(DD, JD),
+         pD = hD._b.pose(DD, JD),
+         zD = hD._b.meta(DD, JD),
+         jD = hD._b.mesh(DD, JD),
+         tD = 0 !== (hD._b.flags(DD, JD) & hD.Wb.HasOpts),
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4873-L4877` → after: `L4912-L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4912-L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4912-L4916) · [Before (L4873-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4873-L4877)

```diff
-         variation: ap === Cp.Xc ? void 0 : null !== (Zp = null !== (Tp = null === jp || void 0 === jp ? void 0 : jp[ap]) && void 0 !== Tp ? Tp : null === jp || void 0 === jp ? void 0 : jp[0]) && void 0 !== Zp ? Zp : "default",
-         pose: Bp === Cp.kc ? void 0 : null !== (zp = Cp.Ab[Bp]) && void 0 !== zp ? zp : Cp.Ab[0],
-         metaInfo: Ip === Cp.kc ? void 0 : Cp.Jc[Ip],
-         meshKind: lp === Cp.kc ? void 0 : Cp.Ic[lp],
-         meshOpts: bp ? ET.decode(new Uint8Array(pp.buffer, pp.byteOffset + op + Cp.Mb.BYTES, gp)) : void 0
+         variation: uD === hD.td ? void 0 : null !== (kD = null !== (sD = null === eD || void 0 === eD ? void 0 : eD[uD]) && void 0 !== sD ? sD : null === eD || void 0 === eD ? void 0 : eD[0]) && void 0 !== kD ? kD : "default",
+         pose: pD === hD.uc ? void 0 : null !== (UD = hD.Ob[pD]) && void 0 !== UD ? UD : hD.Ob[0],
+         metaInfo: zD === hD.uc ? void 0 : hD.hd[zD],
+         meshKind: jD === hD.uc ? void 0 : hD.ed[jD],
+         meshOpts: tD ? JU.decode(new Uint8Array(DD.buffer, DD.byteOffset + JD + hD._b.BYTES, FD)) : void 0
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4890` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4929) · [Before (L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4890)

```diff
-         this.wanted = op ? this.wanted | pp : this.wanted & ~pp;
+         this.wanted = JD ? this.wanted | DD : this.wanted & ~DD;
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4894` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4933) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4894)

```diff
-         null !== Zp ? (0, Cp.ng)(Zp, 0, gp ? 1 : 0) ? (this.held = gp, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== kD ? (0, hD.zg)(kD, 0, FD ? 1 : 0) ? (this.held = FD, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4903` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4942) · [Before (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4903)

```diff
-         return this.complete || this.fill(), null !== (op = this.entries.get("string" === typeof pp ? pp : String(pp))) && void 0 !== op ? op : null
+         return this.complete || this.fill(), null !== (JD = this.entries.get("string" === typeof DD ? DD : String(DD))) && void 0 !== JD ? JD : null
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4962` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5001) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4962)

```diff
-     var gz = gp(7419);
+     var zU = FD(7546);
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4965` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5004) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4965)

```diff
-       if ("message" !== pp.type || pp.dD !== gz.yc.NewClientOptions || pp.payloadKind !== jp.Cc.Msgpack) return null;
+       if ("message" !== DD.type || DD.au !== zU.tc.NewClientOptions || DD.payloadKind !== eD.xc.Msgpack) return null;
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4970-L4971` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5009-L5010) · [Before (L4970-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4970-L4971)

```diff
-     var Tz = gp(812),
-       zz = gp(41537);
+     var tU = FD(757),
+       eU = FD(42159);
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4976-L4978` → after: `L5015-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5015-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5015-L5017) · [Before (L4976-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4976-L4978)

```diff
-         case Cp.Rd.ToggleMenu: {
-           const pp = Cp.I[op];
-           Zp.b.toggleDialog("inventory", null !== pp && void 0 !== pp ? pp : null);
+         case hD.re.ToggleMenu: {
+           const DD = hD.O[JD];
+           kD.d.toggleDialog("inventory", null !== DD && void 0 !== DD ? DD : null);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4981-L4982` → after: `L5020-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5020-L5021) · [Before (L4981-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4981-L4982)

```diff
-         case Cp.Rd.EditBoard:
-           Dp.e.Zl("EditBoard", {
+         case hD.re.EditBoard:
+           dD.h.zj("EditBoard", {
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4986-L4988` → after: `L5025-L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5025-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5025-L5027) · [Before (L4986-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4986-L4988)

```diff
-         case Cp.Rd.EditCodeBlock:
-         case Cp.Rd.ViewCodeBlock:
-           Dp.e.Zl("EditCodeBlock", {
+         case hD.re.EditCodeBlock:
+         case hD.re.ViewCodeBlock:
+           dD.h.zj("EditCodeBlock", {
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4990` → after: `L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5029) · [Before (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4990)

```diff
-             canChangePos: pp === Cp.Rd.EditCodeBlock,
+             canChangePos: DD === hD.re.EditCodeBlock,
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4994-L4995` → after: `L5033-L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5033-L5034) · [Before (L4994-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4994-L4995)

```diff
-         case Cp.Rd.EditCustomLobbyBlock:
-           Dp.e.Zl("EditCustomLobbyBlock", {
+         case hD.re.EditCustomLobbyBlock:
+           dD.h.zj("EditCustomLobbyBlock", {
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4999-L5000` → after: `L5038-L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5038-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5038-L5039) · [Before (L4999-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4999-L5000)

```diff
-         case Cp.Rd.OpenIronChest:
-           Dp.e.Zl("OpenIronChest", {
+         case hD.re.OpenIronChest:
+           dD.h.zj("OpenIronChest", {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5004-L5005` → after: `L5043-L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5043-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5043-L5044) · [Before (L5004-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5004-L5005)

```diff
-         case Cp.Rd.EditNameTag:
-           Dp.e.Zl("EditNameTag", null !== (Bp = null === (Ip = zp.held()) || void 0 === Ip || null === (lp = Ip.attributes.customAttributes) || void 0 === lp ? void 0 : lp.text) && void 0 !== Bp ? Bp : "");
+         case hD.re.EditNameTag:
+           dD.h.zj("EditNameTag", null !== (pD = null === (zD = UD.held()) || void 0 === zD || null === (jD = zD.attributes.customAttributes) || void 0 === jD ? void 0 : jD.text) && void 0 !== pD ? pD : "");
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5007-L5008` → after: `L5046-L5047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5046-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5046-L5047) · [Before (L5007-L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5007-L5008)

```diff
-         case Cp.Rd.EditBook: {
-           var bp, jp, ip;
+         case hD.re.EditBook: {
+           var tD, eD, rD;
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5010-L5012` → after: `L5049-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5049-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5049-L5051) · [Before (L5010-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5010-L5012)

```diff
-           Dp.e.Zl("EditBook", {
-             pages: (0, Tz.R)(null === pp || void 0 === pp || null === (jp = pp.customAttributes) || void 0 === jp ? void 0 : jp.pages),
-             title: null !== (ip = null === pp || void 0 === pp ? void 0 : pp.customDisplayName) && void 0 !== ip ? ip : "Title",
+           dD.h.zj("EditBook", {
+             pages: (0, tU.Y)(null === DD || void 0 === DD || null === (eD = DD.customAttributes) || void 0 === eD ? void 0 : eD.pages),
+             title: null !== (rD = null === DD || void 0 === DD ? void 0 : DD.customDisplayName) && void 0 !== rD ? rD : "Title",
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5017` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5056) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5017)

```diff
-         case Cp.Rd.CantChangeBlock:
+         case hD.re.CantChangeBlock:
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5021-L5022` → after: `L5060-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5060-L5061) · [Before (L5021-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5021-L5022)

```diff
-               Tp = pp ? gp : Zp;
-             (op.getClientOption("canChange") || Tp || "You cannot modify this block" !== gp) && Dp.e.Zl("showBottomMessage", {
+               sD = DD ? FD : kD;
+             (JD.getClientOption("canChange") || sD || "You cannot modify this block" !== FD) && dD.h.zj("showBottomMessage", {
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5028-L5029` → after: `L5067-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5067-L5068) · [Before (L5028-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5028-L5029)

```diff
-         case Cp.Rd.MiddleBarStart:
-           Dp.e.Zl("middleScreenBarInitiate", {
+         case hD.re.MiddleBarStart:
+           dD.h.zj("middleScreenBarInitiate", {
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5031` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5070) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5031)

```diff
-             Io: 1 === gp[0],
+             kx: 1 === FD[0],
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5035-L5036` → after: `L5074-L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5074-L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5074-L5075) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5035-L5036)

```diff
-         case Cp.Rd.MiddleBarStop:
-           Dp.e.Zl("middleScreenBarRemove");
+         case hD.re.MiddleBarStop:
+           dD.h.zj("middleScreenBarRemove");
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5038-L5040` → after: `L5077-L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5077-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5077-L5079) · [Before (L5038-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5038-L5040)

```diff
-         case Cp.Rd.Hitmarker:
-           Dp.e.Zl("localGunHitmarker", {
-             Yp: 1 === op
+         case hD.re.Hitmarker:
+           dD.h.zj("localGunHitmarker", {
+             cF: 1 === JD
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5043-L5044` → after: `L5082-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5082-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5082-L5083) · [Before (L5043-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5043-L5044)

```diff
-         case Cp.Rd.ShotsLeft:
-           Dp.e.Zl("localPlayerNewShotsLeft", Tp);
+         case hD.re.ShotsLeft:
+           dD.h.zj("localPlayerNewShotsLeft", sD);
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046-L5047` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5085-L5086) · [Before (L5046-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5046-L5047)

```diff
-         case Cp.Rd.AimingOverlay:
-           Dp.e.Zl("aimingOverlay", 3 === (3 & op) ? "sniper" : "none");
+         case hD.re.AimingOverlay:
+           dD.h.zj("aimingOverlay", 3 === (3 & JD) ? "sniper" : "none");
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5049-L5050` → after: `L5088-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5088-L5089) · [Before (L5049-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5049-L5050)

```diff
-         case Cp.Rd.BottomMessage:
-           Dp.e.Zl("showBottomMessage", JSON.parse(ap()));
+         case hD.re.BottomMessage:
+           dD.h.zj("showBottomMessage", JSON.parse(uD()));
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5052-L5053` → after: `L5091-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5091-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5091-L5092) · [Before (L5052-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5052-L5053)

```diff
-         case Cp.Rd.Crosshair:
-           zp.inaccuracy = (0, Fg.c)(Tp), (0, zz.b)().crosshairAccuracy(zp.inaccuracy);
+         case hD.re.Crosshair:
+           UD.inaccuracy = (0, fF.d)(sD), (0, eU.b)().crosshairAccuracy(UD.inaccuracy);
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5055` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5094) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5055)

```diff
-         case Cp.Rd.ChargeStage:
+         case hD.re.ChargeStage:
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5057-L5058` → after: `L5096-L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5096-L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5096-L5097) · [Before (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5057-L5058)

```diff
-         case Cp.Rd.EmoteWheelClose:
-           Dp.e.Zl("requestEmoteWheelClose");
+         case hD.re.EmoteWheelClose:
+           dD.h.zj("requestEmoteWheelClose");
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5060-L5061` → after: `L5099-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5099-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5099-L5100) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5060-L5061)

```diff
-         case Cp.Rd.BlockMined:
-           Dp.e.Zl("localBlockMined");
+         case hD.re.BlockMined:
+           dD.h.zj("localBlockMined");
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064` → after: `L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5103) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5064)

```diff
-           throw new qp.d(`UiEvent of no kind: what ${pp}`)
+           throw new yD.e(`UiEvent of no kind: what ${DD}`)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5067-L5072` → after: `L5106-L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5106-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5106-L5111) · [Before (L5067-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5067-L5072)

```diff
-     var Dz = gp(44212),
-       az = gp(38223),
-       Bz = gp(2652),
-       Iz = gp(41605),
-       lz = gp(38252),
-       bz = gp(7407);
+     var hU = FD(45397),
+       rU = FD(38720),
+       GU = FD(2759),
+       BU = FD(42215),
+       LU = FD(38742),
+       SU = FD(7532);
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5097` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5136) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5097)

```diff
-       const zp = () => (gp = (0, Bz.r)(gp, op()), gp);
+       const UD = () => (FD = (0, GU.p)(FD, JD()), FD);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5105` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5144) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5105)

```diff
-           return null !== Zp && Op.push((0, Bz.t)((pp => {
+           return null !== kD && xD.push((0, GU.q)((DD => {
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5128` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5167) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5128)

```diff
-         attributes: (0, Dz.e)("Gun" === (0, lz.itemTypeOf)(op) ? {
+         attributes: (0, hU.b)("Gun" === (0, LU.itemTypeOf)(JD) ? {
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5150` → after: `L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5189) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5150)

```diff
-             displayName: null !== (Zp = Ip.attributes.customDisplayName) && void 0 !== Zp ? Zp : op.getDisplayName(lp),
+             displayName: null !== (kD = zD.attributes.customDisplayName) && void 0 !== kD ? kD : JD.getDisplayName(jD),
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5152` → after: `L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5191) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5152)

```diff
-             clipSize: null !== (Tp = null !== (zp = null === (Op = Ip.attributes.customAttributes) || void 0 === Op || null === (Dp = Op.gunStats) || void 0 === Dp ? void 0 : Dp.clipSize) && void 0 !== zp ? zp : null === (ap = op.getGunStats(lp)) || void 0 === ap ? void 0 : ap.cl … [truncated]
+             clipSize: null !== (sD = null !== (UD = null === (xD = zD.attributes.customAttributes) || void 0 === xD || null === (dD = xD.gunStats) || void 0 === dD ? void 0 : dD.clipSize) && void 0 !== UD ? UD : null === (uD = JD.getGunStats(jD)) || void 0 === uD ? void 0 : uD.cl … [truncated]
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5181` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5220) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5181)

```diff
-               const ap = pp.craftingView(gp.station, Dp, null !== (zp = null === (Op = gp.recipe) || void 0 === Op ? void 0 : Op.YD) && void 0 !== zp ? zp : 0);
+               const uD = DD.craftingView(FD.station, dD, null !== (UD = null === (xD = FD.recipe) || void 0 === xD ? void 0 : xD.Up) && void 0 !== UD ? UD : 0);
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5187` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5226) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5187)

```diff
-                 let Zp = Cp.ib.BYTES;
+                 let kD = hD.tb.BYTES;
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5189-L5190` → after: `L5228-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5228-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5228-L5229) · [Before (L5189-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5189-L5190)

```diff
-                 for (let Ip = Cp.ib.recipes(pp, 0); Ip > 0; Ip--) {
-                   const gp = Cp.db.flags(pp, Zp),
+                 for (let zD = hD.tb.recipes(DD, 0); zD > 0; zD--) {
+                   const FD = hD.mb.flags(DD, kD),
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5192-L5193` → after: `L5231-L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5231-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5231-L5232) · [Before (L5192-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5192-L5193)

```diff
-                       name: op.nameOfId(Cp.db.item(pp, Zp)),
-                       YD: Cp.db.recipe(pp, Zp),
+                       name: JD.nameOfId(hD.mb.item(DD, kD)),
+                       Up: hD.mb.recipe(DD, kD),
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5195-L5197` → after: `L5234-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5234-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5234-L5236) · [Before (L5195-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5195-L5197)

```diff
-                       produces: Cp.db.produces(pp, Zp),
-                       haveIngredients: 0 !== (gp & Cp.bb.HaveIngredients),
-                       listed: 0 !== (gp & Cp.bb.Listed)
+                       produces: hD.mb.produces(DD, kD),
+                       haveIngredients: 0 !== (FD & hD.jb.HaveIngredients),
+                       listed: 0 !== (FD & hD.jb.Listed)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5199-L5201` → after: `L5238-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5238-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5238-L5240) · [Before (L5199-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5199-L5201)

```diff
-                   let Op = Cp.db.requires(pp, Zp);
-                   for (Zp += Cp.db.BYTES; Op > 0; Op--) {
-                     const gp = Cp.gb.items(pp, Zp);
+                   let xD = hD.mb.requires(DD, kD);
+                   for (kD += hD.mb.BYTES; xD > 0; xD--) {
+                     const FD = hD.nb.items(DD, kD);
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5203-L5205` → after: `L5242-L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5242-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5242-L5244) · [Before (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5203-L5205)

```diff
-                       items: Fz(pp, Zp + Cp.gb.BYTES, gp, op),
-                       amt: Cp.gb.amount(pp, Zp)
-                     }), Zp += Cp.gb.BYTES + 2 * gp
+                       items: mU(DD, kD + hD.nb.BYTES, FD, JD),
+                       amt: hD.nb.amount(DD, kD)
+                     }), kD += hD.nb.BYTES + 2 * FD
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5209-L5210` → after: `L5248-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5248-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5248-L5249) · [Before (L5209-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5209-L5210)

```diff
-                 const zp = Cp.ib.flags(pp, 0);
-                 if (null === gp.recipe || 0 === (zp & Cp.hb.Detail)) return {
+                 const UD = hD.tb.flags(DD, 0);
+                 if (null === FD.recipe || 0 === (UD & hD.pb.Detail)) return {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5217-L5222` → after: `L5256-L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5256-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5256-L5261) · [Before (L5217-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5217-L5222)

```diff
-                 for (let Ip = Cp.ib.ingredients(pp, 0); Ip > 0; Ip--) {
-                   const gp = Cp.Z.item(pp, Zp),
-                     Tp = Cp.Z.from(pp, Zp),
-                     zp = Cp.Z.amount(pp, Zp);
-                   Zp += Cp.Z.BYTES;
-                   const ap = Tp === Cp.G ? null : Fz(pp, Zp, Tp, op);
+                 for (let zD = hD.tb.ingredients(DD, 0); zD > 0; zD--) {
+                   const FD = hD.hb.item(DD, kD),
+                     sD = hD.hb.from(DD, kD),
+                     UD = hD.hb.amount(DD, kD);
+                   kD += hD.hb.BYTES;
+                   const uD = sD === hD.M ? null : mU(DD, kD, sD, JD);
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5229` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5268) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5229)

```diff
-                   YD: Bp
+                   Up: pD
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5236-L5238` → after: `L5275-L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5275-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5275-L5277) · [Before (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5236-L5238)

```diff
-                     YD: Bp,
-                     craftAllTimes: Cp.ib.craftAllTimes(pp, 0),
-                     roomForOne: 0 !== (zp & Cp.hb.RoomForOne),
+                     Up: pD,
+                     craftAllTimes: hD.tb.craftAllTimes(DD, 0),
+                     roomForOne: 0 !== (UD & hD.pb.RoomForOne),
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5261` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5300) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5261)

```diff
-             for (let op = 0; op < Cp.hd; op++) Zp.push(rz(pp.slot(op)));
+             for (let JD = 0; JD < hD.Gd; JD++) kD.push(CU(DD.slot(JD)));
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5271-L5272` → after: `L5310-L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5310-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5310-L5311) · [Before (L5271-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5271-L5272)

```diff
-             if (gp > Cp.hd) {
-               for (let op = Cp.hd; op < gp; op++) Dp.push(rz(pp.slot(op)));
+             if (FD > hD.Gd) {
+               for (let JD = hD.Gd; JD < FD; JD++) dD.push(CU(DD.slot(JD)));
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5275-L5276` → after: `L5314-L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5314-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5314-L5315) · [Before (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5275-L5276)

```diff
-                 pos: [...pp.Fg],
-                 numSlots: gp - Cp.hd,
+                 pos: [...DD.Ys],
+                 numSlots: FD - hD.Gd,
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5314` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5353) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5314)

```diff
-             return (0, bz.z)((() => {
+             return (0, SU.x)((() => {
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5321-L5328` → after: `L5360-L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5360-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5360-L5367) · [Before (L5321-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5321-L5328)

```diff
-           hotbarSlotRequested: (0, Bz.b)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, Bz.b)("ScrollInventorySlot"),
-           numberKeyPressed: (0, Bz.b)("numkeyPressed"),
-           inventoryDropRequested: (0, Bz.b)("DropInvenItem"),
-           chestToggled: (0, Bz.b)("chestToggleFromServer"),
-           chestRefreshed: (0, Bz.b)("chestRefreshedFromServer", Rz),
-           inventorySynced: (0, Bz.b)("syncedInvenFromServer", Rz),
-           enchantingTableOpened: (0, Bz.b)("enchantingTable", (pp => {
+           hotbarSlotRequested: (0, GU.d)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, GU.d)("ScrollInventorySlot"),
+           numberKeyPressed: (0, GU.d)("numkeyPressed"),
+           inventoryDropRequested: (0, GU.d)("DropInvenItem"),
+           chestToggled: (0, GU.d)("chestToggleFromServer"),
+           chestRefreshed: (0, GU.d)("chestRefreshedFromServer", iU),
+           inventorySynced: (0, GU.d)("syncedInvenFromServer", iU),
+           enchantingTableOpened: (0, GU.d)("enchantingTable", (DD => {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5331` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5370) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5331)

```diff
-               SO: Zp
+               az: kD
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5376` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5415) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5376)

```diff
-             pp.closeChest(), pp.flush(Zp), Dp.e.Zl("chestClosedByPlayer")
+             DD.closeChest(), DD.flush(kD), dD.h.zj("chestClosedByPlayer")
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5384` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5423) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5384)

```diff
-               YD: Zp,
+               Up: kD,
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5414` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5453) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5414)

```diff
-               if (!Tp || !op.getClientOption("canCraft") || !(0, az.n)(Zp) || (0, az.j)(Tp.attributes)) return Sz;
+               if (!sD || !JD.getClientOption("canCraft") || !(0, rU.k)(kD) || (0, rU.i)(sD.attributes)) return TU;
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5418` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5457) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5418)

```diff
-               for (let Dp = 0; Dp < Iz.e; Dp++) {
+               for (let dD = 0; dD < BU.g; dD++) {
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5461` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5500) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5461)

```diff
-           Gw: 0,
+           iN: 0,
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5464` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5503) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5464)

```diff
-           aj: [0, 0, 0]
+           Ie: [0, 0, 0]
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5480-L5481` → after: `L5519-L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5519-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5519-L5520) · [Before (L5480-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5480-L5481)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (Cp.u.playerFlags(pp, 0) & Cp.td.Breaking) && Cp.u.breakingProgress(pp, 0) >= 0, this.isBreaking)
-           for (let op = 0; op < 3; op++) this.breaking[op] = Cp.u.breakingPos(pp, 0, op)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (hD.y.playerFlags(DD, 0) & hD.Sd.Breaking) && hD.y.breakingProgress(DD, 0) >= 0, this.isBreaking)
+           for (let JD = 0; JD < 3; JD++) this.breaking[JD] = hD.y.breakingPos(DD, 0, JD)
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5485-L5486` → after: `L5524-L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5524-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5524-L5525) · [Before (L5485-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5485-L5486)

```diff
-           op = Cp.u.targetBlockId(pp, 0);
-         if (this.hasTarget = op !== Cp.Tc, this.hasTarget) {
+           JD = hD.y.targetBlockId(DD, 0);
+         if (this.hasTarget = JD !== hD.sd, this.hasTarget) {
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5488-L5489` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5527-L5528) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5488-L5489)

```diff
-           gp.Gw = op;
-           for (let op = 0; op < 3; op++) gp.position[op] = Cp.u.targetBlock(pp, 0, op), gp.normal[op] = Cp.u.targetNormal(pp, 0, op), gp.aj[op] = Cp.u.targetAdjacent(pp, 0, op)
+           FD.iN = JD;
+           for (let JD = 0; JD < 3; JD++) FD.position[JD] = hD.y.targetBlock(DD, 0, JD), FD.normal[JD] = hD.y.targetNormal(DD, 0, JD), FD.Ie[JD] = hD.y.targetAdjacent(DD, 0, JD)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5497-L5500` → after: `L5536-L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5536-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5536-L5539) · [Before (L5497-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5497-L5500)

```diff
-     var yz = gp(42932),
-       sz = gp(42912),
-       Jz = gp(41118),
-       Lz = gp(37691);
+     var EU = FD(43868),
+       YU = FD(43852),
+       MU = FD(41718),
+       NU = FD(38095);
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5525` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5564) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5525)

```diff
-         return (this.game._getTotalBooleanVal() ? kz : 0) | (this.client._getTotalBooleanVal() ? Mz : 0)
+         return (this.game._getTotalBooleanVal() ? aU : 0) | (this.client._getTotalBooleanVal() ? RU : 0)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5533-L5534` → after: `L5572-L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5572-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5572-L5573) · [Before (L5533-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5533-L5534)

```diff
-         let Zp = Cp.Pb.Keep;
-         return null !== gp && (Zp = gp ? Cp.Pb.On : Cp.Pb.Off), !(!pp || !(0, Cp.se)(pp, 0, Zp, op, gp ? 1 : 0)) && (this.held = op, this.movesFly = null, !0)
+         let kD = hD.ac.Keep;
+         return null !== FD && (kD = FD ? hD.ac.On : hD.ac.Off), !(!DD || !(0, hD.Pe)(DD, 0, kD, JD, FD ? 1 : 0)) && (this.held = JD, this.movesFly = null, !0)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5537` → after: `L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5576) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5537)

```diff
-     var Xz = gp(43097);
+     var oU = FD(44033);
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5542` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5581) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5542)

```diff
-           x: ap.b,
+           x: uD.e,
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5550` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5589) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5550)

```diff
-           op = Cp.u.viewProj;
+           JD = hD.y.viewProj;
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5558` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5597) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5558)

```diff
-         for (let gp = 0; gp < 3; gp++) op[gp] = Cp.u.eye(pp, 0, gp);
+         for (let FD = 0; FD < 3; FD++) JD[FD] = hD.y.eye(DD, 0, FD);
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5563` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5602) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5563)

```diff
-           op = Cp.u.viewProj,
+           JD = hD.y.viewProj,
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5574` → after: `L5613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5613) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5574)

```diff
-         return Cp.u.heading(this.api.apiView, 0)
+         return hD.y.heading(this.api.apiView, 0)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5577` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5616) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5577)

```diff
-         return Cp.u.pitch(this.api.apiView, 0)
+         return hD.y.pitch(this.api.apiView, 0)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5580` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5619) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5580)

```diff
-         return Cp.u.tanHalfFovX(this.api.apiView, 0)
+         return hD.y.tanHalfFovX(this.api.apiView, 0)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5583` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5622) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5583)

```diff
-         return Cp.u.tanHalfFovY(this.api.apiView, 0)
+         return hD.y.tanHalfFovY(this.api.apiView, 0)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5606-L5608` → after: `L5645-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5645-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5645-L5647) · [Before (L5606-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5606-L5608)

```diff
-           ap = Cp.u.viewProj,
-           Bp = Op > 0 ? gp / Op : 0,
-           Ip = Op > 0 ? -Zp / Op : 0,
+           uD = hD.y.viewProj,
+           pD = xD > 0 ? FD / xD : 0,
+           zD = xD > 0 ? -kD / xD : 0,
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5637-L5640` → after: `L5676-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5676-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5676-L5679) · [Before (L5637-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5637-L5640)

```diff
-           Zp = pp[0] - Cp.u.origin(gp, 0, 0),
-           Tp = pp[1] - Cp.u.origin(gp, 0, 1),
-           zp = pp[2] - Cp.u.origin(gp, 0, 2),
-           Op = Cp.u.viewProj;
+           kD = DD[0] - hD.y.origin(FD, 0, 0),
+           sD = DD[1] - hD.y.origin(FD, 0, 1),
+           UD = DD[2] - hD.y.origin(FD, 0, 2),
+           xD = hD.y.viewProj;
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5644` → after: `L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5683) · [Before (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5644)

```diff
-         return (0, ap.f)(pp, op, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, uD.i)(DD, JD, this.screenBandPct.x, this.screenBandPct.y)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5647` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5686) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5647)

```diff
-     var Wz = gp(7435);
+     var vU = FD(7559);
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5649` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5688) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5649)

```diff
-       Gz = new Uint8Array(Cp.N * Cp.M);
+       lU = new Uint8Array(hD.W * hD.S);
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5662-L5663` → after: `L5701-L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5701-L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5701-L5702) · [Before (L5662-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5662-L5663)

```diff
-         const op = new Uint8Array(Cp.N),
-           gp = new Uint8Array(Cp.N);
+         const JD = new Uint8Array(hD.W),
+           FD = new Uint8Array(hD.W);
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5671` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5710) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5671)

```diff
-           if (Zp === Cp.N) break;
+           if (kD === hD.W) break;
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5675` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5714) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5675)

```diff
-           } = cz.encodeInto(zp, Gz.subarray(Tp, Tp + Cp.M));
+           } = PU.encodeInto(UD, lU.subarray(sD, sD + hD.S));
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5677-L5678` → after: `L5716-L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5716-L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5716-L5717) · [Before (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5677-L5678)

```diff
-           const ap = Wz.i[Op];
-           op[Zp] = "number" === typeof ap ? ap : 0, gp[Zp] = Dp, Zp++, Tp += Dp
+           const uD = vU.j[xD];
+           JD[kD] = "number" === typeof uD ? uD : 0, FD[kD] = dD, kD++, sD += dD
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5680` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5719) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5680)

```diff
-         this.held = (0, Cp.$d)(pp, 0, Zp, op, gp, Gz.subarray(0, Tp))
+         this.held = (0, hD.ze)(DD, 0, kD, JD, FD, lU.subarray(0, sD))
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5686-L5687` → after: `L5725-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5725-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5725-L5726) · [Before (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5686-L5687)

```diff
-       return Zp.length <= Cp.M && function(pp, op, gp, Zp) {
-         return (0, pT.b)(), (0, Cp.hf)(pp, op, gp, Zp)
+       return kD.length <= hD.S && function(DD, JD, FD, kD) {
+         return (0, ds.c)(), (0, hD.Hf)(DD, JD, FD, kD)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5702-L5704` → after: `L5741-L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5741-L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5741-L5743) · [Before (L5702-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5702-L5704)

```diff
-         off: Cp.xd.Off,
-         key: Cp.xd.Key,
-         touch: Cp.xd.Touch
+         off: hD.Vd.Off,
+         key: hD.Vd.Key,
+         touch: hD.Vd.Touch
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5709-L5710` → after: `L5748-L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5748-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5748-L5749) · [Before (L5709-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5709-L5710)

```diff
-         this.options = pp, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, qp.i)(pp)) throw pp;
+         this.options = DD, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, yD.g)(DD)) throw DD;
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5712` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5751) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5712)

```diff
-         }, this.api = pp.api, this.tables = pp.tables, this.onError = null !== (op = pp.onError) && void 0 !== op ? op : pp => {
+         }, this.api = DD.api, this.tables = DD.tables, this.onError = null !== (JD = DD.onError) && void 0 !== JD ? JD : DD => {
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5765` → after: `L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5804) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5765)

```diff
-             this.bl(op), null === (gp = pp.reportCameraFault) || void 0 === gp || gp.call(pp, op)
+             this.Bj(JD), null === (FD = DD.reportCameraFault) || void 0 === FD || FD.call(DD, JD)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5773` → after: `L5812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5812) · [Before (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5773)

```diff
-         return this.itemSources ??= vz(this.items, this.tables, (() => this.localPlayerAlive()), this.bl), this.itemSources
+         return this.itemSources ??= bU(this.items, this.tables, (() => this.localPlayerAlive()), this.Bj), this.itemSources
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5789` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5828) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5789)

```diff
-         return null !== op && (gp = op, Zp = 0, Tp = pp[0], zp = pp[1], Op = pp[2], (0, pT.b)(), (0, Cp.he)(gp, Zp, Tp, zp, Op));
+         return null !== JD && (FD = JD, kD = 0, sD = DD[0], UD = DD[1], xD = DD[2], (0, ds.c)(), (0, hD.Ie)(FD, kD, sD, UD, xD));
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5797` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5836) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5797)

```diff
-         return null === op ? (this.pendingZoom = pp, !1) : (this.pendingZoom = null, (0, Cp.ig)(op, 0, pp, 1))
+         return null === JD ? (this.pendingZoom = DD, !1) : (this.pendingZoom = null, (0, hD.rg)(JD, 0, DD, 1))
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5801` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5840) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5801)

```diff
-         return null !== op && (0, Cp.dg)(op, 0, pp ? 1 : 0)
+         return null !== JD && (0, hD.mg)(JD, 0, DD ? 1 : 0)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5805` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5844) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5805)

```diff
-         return null !== pp && (op = pp, gp = 0, (0, pT.b)(), (0, Cp.yf)(op, gp));
+         return null !== DD && (JD = DD, FD = 0, (0, ds.c)(), (0, hD.Qf)(JD, FD));
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5817` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5856) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5817)

```diff
-         return null !== Op && (0, Cp.Ye)(Op, 0, pp, op, gp, Zp, Tp, zp)
+         return null !== xD && (0, hD.sf)(xD, 0, DD, JD, FD, kD, sD, UD)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5821` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5860) · [Before (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5821)

```diff
-         return null !== op && (0, Cp.kg)(op, 0, null !== pp && void 0 !== pp ? pp : 1 / 0)
+         return null !== JD && (0, hD.wg)(JD, 0, null !== DD && void 0 !== DD ? DD : 1 / 0)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5826` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5865) · [Before (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5826)

```diff
-         return null !== Zp && oT(Zp, gp ? jp.Hd : 0, pp, (0, Rg.i)(op))
+         return null !== kD && us(kD, FD ? eD.pd : 0, DD, (0, SF.f)(JD))
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5847` → after: `L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5886) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5847)

```diff
-         this.overflowGen = Cp.u.eventOverflowGen(gp, 0), this.resyncOwed = 0 !== Cp.u.eventOverflowMask(gp, 0), pp.setGameHost(this), pp.setEventWalker((pp => {
+         this.overflowGen = hD.y.eventOverflowGen(FD, 0), this.resyncOwed = 0 !== hD.y.eventOverflowMask(FD, 0), DD.setGameHost(this), DD.setEventWalker((DD => {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5855` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5894) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5855)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : tz(Cp.u.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : kx(hD.y.promptEntity(this.api.apiView, 0))
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5858` → after: `L5897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5897) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5858)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? Cp.rc.None : Cp.u.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? hD.Fc.None : hD.y.interactLabel(this.api.apiView, 0)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5861` → after: `L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5900) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5861)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : Cp.u.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : hD.y.interactIcon(this.api.apiView, 0)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5871` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5910) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5871)

```diff
-         "connection" === pp.type ? pp.phase === jp.G.Activated && pp.conn !== this.activeConn && pp.conn > this.closedThrough ? (this.endSession(), this.activeConn = pp.conn, this.endGameGrants(), this.dropGameCamera()) : pp.phase !== jp.G.Left && pp.phase !== jp.G.Closed || pp.c … [truncated]
+         "connection" === DD.type ? DD.phase === eD.F.Activated && DD.conn !== this.activeConn && DD.conn > this.closedThrough ? (this.endSession(), this.activeConn = DD.conn, this.endGameGrants(), this.dropGameCamera()) : DD.phase !== eD.F.Left && DD.phase !== eD.F.Closed || DD.c … [truncated]
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5892` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5931) · [Before (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5892)

```diff
-             if ("message" !== pp.type || pp.dD !== gz.yc.GameCodeMessage || pp.payloadKind !== jp.Cc.Msgpack) return null;
+             if ("message" !== DD.type || DD.au !== zU.tc.GameCodeMessage || DD.payloadKind !== eD.xc.Msgpack) return null;
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5906` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5945) · [Before (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5906)

```diff
-             (0, Lp.b)(pp, gp)
+             (0, bD.d)(DD, FD)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5940` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5979) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5940)

```diff
-         this.highlightOwed = null === op ? !(0, Cp.Fe)(pp, 0, Qz, Qz, 0) : !(0, Cp.Fe)(pp, 0, op.pos, op.normal, 1)
+         this.highlightOwed = null === JD ? !(0, hD.bf)(DD, 0, Dx, Dx, 0) : !(0, hD.bf)(DD, 0, JD.pos, JD.normal, 1)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5953` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5992) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5953)

```diff
-           Tp = pp.gameNameWithVariation, Op = null !== (Bp = (0, zp.Lb)(Tp)) && void 0 !== Bp ? Bp : void 0, Dp = (0, Jp.k)(pp.lobbyName), ap = (0, Jp.y)(pp.lobbyName)
+           sD = DD.gameNameWithVariation, xD = null !== (pD = (0, UD.Zb)(sD)) && void 0 !== pD ? pD : void 0, dD = (0, VD.q)(DD.lobbyName), uD = (0, VD.F)(DD.lobbyName)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5964` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6003) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5964)

```diff
-           lp = null !== (jp = null === (qp = this.options.gameFactory((0, zp.Ob)(Tp))) || void 0 === qp ? void 0 : qp(ap, Dp, Op, Ip)) && void 0 !== jp ? jp : {}
+           jD = null !== (eD = null === (yD = this.options.gameFactory((0, UD.cc)(sD))) || void 0 === yD ? void 0 : yD(uD, dD, xD, zD)) && void 0 !== eD ? eD : {}
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5966` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6005) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5966)

```diff
-           this.bl(dp)
+           this.Bj(LD)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5977` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6016) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5977)

```diff
-           this.bl(dp)
+           this.Bj(LD)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5980` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6019) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5980)

```diff
-         this.owners = Up, this.tickers = Up.filter((pp => void 0 !== pp.Ll)), this.renderers = Up.filter((pp => void 0 !== pp.onAfterRender)), this.receivers = Up.filter((pp => void 0 !== pp.onReceivedMessageFromServer)), this.writeAltVeto(Up), this.writeHooks(Up), this.writePubl … [truncated]
+         this.owners = GD, this.tickers = GD.filter((DD => void 0 !== DD.Yj)), this.renderers = GD.filter((DD => void 0 !== DD.onAfterRender)), this.receivers = GD.filter((DD => void 0 !== DD.onReceivedMessageFromServer)), this.writeAltVeto(GD), this.writeHooks(GD), this.writePubl … [truncated]
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6006` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6045) · [Before (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6006)

```diff
-           this.round(this.tickers, ez), (0, bz.c)(performance.now() - pp)
+           this.round(this.tickers, sx), (0, SU.e)(performance.now() - DD)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6016-L6017` → after: `L6055-L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6055-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6055-L6056) · [Before (L6016-L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6016-L6017)

```diff
-           Zp = Cp.u.frameMs(gp, 0);
-         Jz.j.frame(Zp, Cp.u.heading(gp, 0), Cp.u.pitch(gp, 0), Jz.g[pp]);
+           kD = hD.y.frameMs(FD, 0);
+         MU.n.frame(kD, hD.y.heading(FD, 0), hD.y.pitch(FD, 0), MU.h[DD]);
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6033` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6072) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6033)

```diff
-           this.bl(Op)
+           this.Bj(xD)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6035` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6074) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6035)

```diff
-         this.showZoom(), this.items.flush(this.bl), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Bj), this.writePromptWatch(), this.writeCustomButtons();
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6037` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6076) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6037)

```diff
-         this.ticks = 0, (0, bz.g)(zp, pp, Tp, this.bl)
+         this.ticks = 0, (0, SU.j)(UD, DD, sD, this.Bj)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6044` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6083) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6044)

```diff
-           op = Cp.u.eventOverflowGen(pp, 0),
+           JD = hD.y.eventOverflowGen(DD, 0),
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6048` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6087) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6048)

```diff
-         const Zp = Cp.u.eventOverflowMask(pp, 0),
+         const kD = hD.y.eventOverflowMask(DD, 0),
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6050` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6089) · [Before (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6050)

```diff
-         0 === Zp || null === Tp || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Cp.oe)(Tp, 0, Zp);
+         0 === kD || null === sD || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, hD.Me)(sD, 0, kD);
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6057` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6096) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6057)

```diff
-         if (pp === Cp.gc.Director) try {
+         if (DD === hD.rc.Director) try {
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6060` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6099) · [Before (L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6060)

```diff
-           return this.bl(Bp), Cp.mb.None
+           return this.Bj(pD), hD.vb.None
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6062` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6101) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6062)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return pp === Cp.gc.AltVeto ? Cp.m.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return DD === hD.rc.AltVeto ? hD.j.Allow : 0;
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6066` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6105) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6066)

```diff
-           throw (0, qp.i)(Bp) && (this.fault = Bp), Bp
+           throw (0, yD.g)(pD) && (this.fault = pD), pD
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6079-L6080` → after: `L6118-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6118-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6118-L6119) · [Before (L6079-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6079-L6080)

```diff
-           case Cp.gc.AltVeto:
-           case Cp.gc.AltAction: {
+           case hD.rc.AltVeto:
+           case hD.rc.AltAction: {
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6085` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6124) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6085)

```diff
-             if (pp === Cp.gc.AltAction) return this.first((pp => {
+             if (DD === hD.rc.AltAction) return this.first((DD => {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6132) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6093)

```diff
-             return "preventAction" === ip ? Cp.m.Prevent : "preventPlacement" === ip ? Cp.m.PreventPlacement : Cp.m.Allow
+             return "preventAction" === rD ? hD.j.Prevent : "preventPlacement" === rD ? hD.j.PreventPlacement : hD.j.Allow
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6095` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6134) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6095)

```diff
-           case Cp.gc.Click: {
+           case hD.rc.Click: {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6097-L6098` → after: `L6136-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6136-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6136-L6137) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6097-L6098)

```diff
-               Ip = 0 !== (pp & Cp.W.Alt),
-               lp = 0 !== (pp & Cp.W.HasPos),
+               zD = 0 !== (DD & hD.fb.Alt),
+               jD = 0 !== (DD & hD.fb.HasPos),
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6102` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6141) · [Before (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6102)

```diff
-               rp = 0 !== (pp & Cp.W.Up),
+               BD = 0 !== (DD & hD.fb.Up),
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6104` → after: `L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6143) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6104)

```diff
-             if (0 === (pp & Cp.W.AttackOnly) && this.first((pp => {
+             if (0 === (DD & hD.fb.AttackOnly) && this.first((DD => {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6117` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6156) · [Before (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6117)

```diff
-           case Cp.gc.ChangeBlock: {
+           case hD.rc.ChangeBlock: {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6125` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6164) · [Before (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6125)

```diff
-           case Cp.gc.DropItem: {
+           case hD.rc.DropItem: {
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6172) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6133)

```diff
-             return this.onError(new Error(`Unknown game call kind ${pp}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${DD}`)), 0
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6137` → after: `L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6176) · [Before (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6137)

```diff
-         const Dp = Tp === Cp.Nc ? null : uz.decode(this.api.eventBytes(zp, Math.min(Tp, Op)));
+         const dD = sD === hD.ld ? null : wU.decode(this.api.eventBytes(UD, Math.min(sD, xD)));
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6139-L6141` → after: `L6178-L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6178-L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6178-L6180) · [Before (L6139-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6139-L6141)

```diff
-           Zp: [pp, op, gp],
-           Tp: Zp,
-           zp: Dp
+           DD: [DD, JD, FD],
+           JD: kD,
+           kD: dD
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6149` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6188) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6149)

```diff
-         })), this.Zl("blockChangeRefused", null), this.Zl("EditBoard", {
+         })), this.zj("blockChangeRefused", null), this.zj("EditBoard", {
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6151` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6190) · [Before (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6151)

```diff
-         }), this.Zl("EditCodeBlock", {
+         }), this.zj("EditCodeBlock", {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6157` → after: `L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6196) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6157)

```diff
-         pp === Cp.uc.ChestOpened ? this.items.chestOpened(gp, Zp, Tp) : pp !== Cp.uc.Synced && pp !== Cp.uc.ChestClosed && pp !== Cp.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         DD === hD.Mc.ChestOpened ? this.items.chestOpened(FD, kD, sD) : DD !== hD.Mc.Synced && DD !== hD.Mc.ChestClosed && DD !== hD.Mc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6160-L6161` → after: `L6199-L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6199-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6199-L6200) · [Before (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6160-L6161)

```diff
-               case Cp.uc.Synced:
-                 Dp.e.Zl("syncedInvenFromServer");
+               case hD.Mc.Synced:
+                 dD.h.zj("syncedInvenFromServer");
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6163-L6165` → after: `L6202-L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6202-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6202-L6204) · [Before (L6163-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6163-L6165)

```diff
-               case Cp.uc.ChestOpened:
-               case Cp.uc.ChestClosed:
-                 Dp.e.Zl("chestToggleFromServer", pp === Cp.uc.ChestOpened, !0);
+               case hD.Mc.ChestOpened:
+               case hD.Mc.ChestClosed:
+                 dD.h.zj("chestToggleFromServer", DD === hD.Mc.ChestOpened, !0);
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6167-L6168` → after: `L6206-L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6206-L6207) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6167-L6168)

```diff
-               case Cp.uc.ChestRefreshed:
-                 Dp.e.Zl("chestRefreshedFromServer");
+               case hD.Mc.ChestRefreshed:
+                 dD.h.zj("chestRefreshedFromServer");
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6170-L6172` → after: `L6209-L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6209-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6209-L6211) · [Before (L6170-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6170-L6172)

```diff
-               case Cp.uc.EnchantingTable:
-                 Dp.e.Zl("enchantingTable", {
-                   SO: Zp,
+               case hD.Mc.EnchantingTable:
+                 dD.h.zj("enchantingTable", {
+                   az: kD,
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6176-L6177` → after: `L6215-L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6215-L6216) · [Before (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6176-L6177)

```diff
-               case Cp.uc.HotbarRequest:
-                 Dp.e.Zl("setSelectedInventorySlotI", op, !0);
+               case hD.Mc.HotbarRequest:
+                 dD.h.zj("setSelectedInventorySlotI", JD, !0);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6179-L6180` → after: `L6218-L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6218-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6218-L6219) · [Before (L6179-L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6179-L6180)

```diff
-               case Cp.uc.Scrolled:
-                 Dp.e.Zl("ScrollInventorySlot", op);
+               case hD.Mc.Scrolled:
+                 dD.h.zj("ScrollInventorySlot", JD);
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6182-L6183` → after: `L6221-L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6221-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6221-L6222) · [Before (L6182-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6182-L6183)

```diff
-               case Cp.uc.NumberKey:
-                 Dp.e.Zl("numkeyPressed", op + 1);
+               case hD.Mc.NumberKey:
+                 dD.h.zj("numkeyPressed", JD + 1);
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6185-L6186` → after: `L6224-L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6224-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6224-L6225) · [Before (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6185-L6186)

```diff
-               case Cp.uc.DropRequested:
-                 Dp.e.Zl("DropInvenItem", 0 !== op);
+               case hD.Mc.DropRequested:
+                 dD.h.zj("DropInvenItem", 0 !== JD);
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6189` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6228) · [Before (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6189)

```diff
-                 throw new qp.d(`InventoryEvent of no kind: what ${pp}`)
+                 throw new yD.e(`InventoryEvent of no kind: what ${DD}`)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6198` → after: `L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6237) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6198)

```diff
-         this.Zl("shotPlayer", {
+         this.zj("shotPlayer", {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6206-L6207` → after: `L6245-L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6245-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6245-L6246) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6206-L6207)

```diff
-         if (0 === (gp & jp.Wb.Watched)) this.Zl("closeShopOnDamaged", null);
-         else if (!(0, Mp.e)()) return;
+         if (0 === (FD & eD.Wb.Watched)) this.zj("closeShopOnDamaged", null);
+         else if (!(0, iD.h)()) return;
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6209-L6210` → after: `L6248-L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6248-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6248-L6249) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6209-L6210)

```diff
-           Dp.e.Zl("damagedByOtherPlayer", {
-             JT: null,
+           dD.h.zj("damagedByOtherPlayer", {
+             UD: null,
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6212` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6251) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6212)

```diff
-             Go: pp
+             Ls: DD
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6218-L6219` → after: `L6257-L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6257-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6257-L6258) · [Before (L6218-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6218-L6219)

```diff
-           Dp.e.Zl("yourAttackHit", {
-             Yp: Zp,
+           dD.h.zj("yourAttackHit", {
+             cF: kD,
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6226` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6265) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6226)

```diff
-         this.localPhysicsType = pp, this.Zl("PlayerPhysicsTypeUpdate", pp)
+         this.localPhysicsType = DD, this.zj("PlayerPhysicsTypeUpdate", DD)
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6230` → after: `L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6269) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6230)

```diff
-           pp === jp.Wd.UPDATE ? (0, np.g)(op, {
+           DD === eD.Cd.UPDATE ? (0, mD.g)(JD, {
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6235` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6274) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6235)

```diff
-           }) : kp.d.remove(op)
+           }) : TD.e.remove(JD)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6242` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6281) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6242)

```diff
-         this.Zl("showBottomMessage", {
+         this.zj("showBottomMessage", {
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6249` → after: `L6288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6288) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6249)

```diff
-         this.Zl("showBottomMessage", Hz)
+         this.zj("showBottomMessage", XU)
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6253` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6292) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6253)

```diff
-         !this.zoomUnshown || pp && this.zoomHeld || (this.zoomUnshown = !1, this.Zl("cameraZoomSet", this.zoom)), this.zoomHeld = pp
+         !this.zoomUnshown || DD && this.zoomHeld || (this.zoomUnshown = !1, this.zj("cameraZoomSet", this.zoom)), this.zoomHeld = DD
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6258-L6262` → after: `L6297-L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6297-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6297-L6301) · [Before (L6258-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6258-L6262)

```diff
-             JT: op,
-             kT: gp
-           } = (0, yz.c)(sz.u, pp);
-           Dp.e.Zl("damagedByOtherPlayer", {
-             JT: op,
+             UD: JD,
+             xD: FD
+           } = (0, EU.c)(YU.t, DD);
+           dD.h.zj("damagedByOtherPlayer", {
+             UD: JD,
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6283` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6322) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6283)

```diff
-                   mode: Cp.Td.All,
+                   mode: hD.ue.All,
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6287-L6288` → after: `L6326-L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6326-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6326-L6327) · [Before (L6287-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6287-L6288)

```diff
-               } return Zp ? gp.size > Cp.Hc ? {
-               mode: Cp.Td.All,
+               } return kD ? FD.size > hD.bd ? {
+               mode: hD.ue.All,
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6291` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6330) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6291)

```diff
-               mode: Cp.Td.Filter,
+               mode: hD.ue.Filter,
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6294` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6333) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6294)

```diff
-               mode: Cp.Td.Off,
+               mode: hD.ue.Off,
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6300` → after: `L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6339) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6300)

```diff
-             mode: Cp.Td.All,
+             mode: hD.ue.All,
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6304` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6343) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6304)

```diff
-         if (gp.mode === Cp.Td.Off && !this.vetoSet) return;
+         if (FD.mode === hD.ue.Off && !this.vetoSet) return;
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6306` → after: `L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6345) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6306)

```diff
-         (0, Cp.Jf)(op, 0, gp.mode, gp.roots.length, Zp) ? this.vetoSet = gp.mode !== Cp.Td.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, hD.Wf)(JD, 0, FD.mode, FD.roots.length, kD) ? this.vetoSet = FD.mode !== hD.ue.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6319` → after: `L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6358) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6319)

```diff
-           for (const gp of pp) gp.onPlayerAltAction && (op |= 1 << Cp.gc.AltAction), (gp.onPlayerClick || gp.onPlayerClickUp || gp.onPlayerAttackEntity) && (op |= 1 << Cp.gc.Click), gp.onPlayerChangeBlock && (op |= 1 << Cp.gc.ChangeBlock), gp.onPlayerDropItem && (op |= 1 << Cp.gc … [truncated]
+           for (const FD of DD) FD.onPlayerAltAction && (JD |= 1 << hD.rc.AltAction), (FD.onPlayerClick || FD.onPlayerClickUp || FD.onPlayerAttackEntity) && (JD |= 1 << hD.rc.Click), FD.onPlayerChangeBlock && (JD |= 1 << hD.rc.ChangeBlock), FD.onPlayerDropItem && (JD |= 1 << hD.rc … [truncated]
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6322` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6361) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6322)

```diff
-         (0 !== gp || this.hooksSet) && ((0, Cp.Wf)(op, 0, gp) ? this.hooksSet = 0 !== gp : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== FD || this.hooksSet) && ((0, hD.gg)(JD, 0, FD) ? this.hooksSet = 0 !== FD : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6331` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6370) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6331)

```diff
-         op !== this.promptWatchSent && pp && !this.stopped() && (0, Cp.qg)(pp, 0, Ez[op]) && (this.promptWatchSent = op)
+         JD !== this.promptWatchSent && DD && !this.stopped() && (0, hD.Ag)(DD, 0, Jx[JD]) && (this.promptWatchSent = JD)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6335` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6374) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6335)

```diff
-         op && pp !== this.writtenPublicLobby && ((0, Cp.hg)(op, 0, pp ? 1 : 0) ? this.writtenPublicLobby = pp : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         JD && DD !== this.writtenPublicLobby && ((0, hD.og)(JD, 0, DD ? 1 : 0) ? this.writtenPublicLobby = DD : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6339` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6378) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6339)

```diff
-         op && ((0, Cp.Yf)(op, 0, null === pp ? 0 : 1, null === pp ? xz : Yz.encode(pp)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         JD && ((0, hD.ig)(JD, 0, null === DD ? 0 : 1, null === DD ? AU : WU.encode(DD)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6349` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6388) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6349)

```diff
-             this.bl(gp)
+             this.Bj(FD)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6355` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6394) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6355)

```diff
-           Dp.e.Zl(pp, op)
+           dD.h.zj(DD, JD)
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6362` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6401) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6362)

```diff
-           this.bl(pp)
+           this.Bj(DD)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6369` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6408) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6369)

```diff
-           this.bl(pp)
+           this.Bj(DD)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6374` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6413) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6374)

```diff
-         this.sessionLive = !1, this.localPhysicsType = sp.l.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = ZD.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6404` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6443) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6404)

```diff
-         void 0 !== op && this.bl(op)
+         void 0 !== JD && this.Bj(JD)
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6414` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6453) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6414)

```diff
-             gp ? this.onError(Tp) : this.bl(Tp)
+             FD ? this.onError(sD) : this.Bj(sD)
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6422` → after: `L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6461) · [Before (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6422)

```diff
-           this.bl(op)
+           this.Bj(JD)
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6428` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6467) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6428)

```diff
-       return pp === Cp.Qc ? null : String(pp)
+       return DD === hD.md ? null : String(DD)
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6432` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6471) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6432)

```diff
-       pp.Ll(jp.Pd)
+       DD.Yj(eD.vd)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6458-L6463` → after: `L6497-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6497-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6497-L6503) · [Before (L6458-L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6458-L6463)

```diff
-       oO = [Nz, pO];
-     const gO = [...oO, ...RZ.g];
-     var ZO = gp(37639),
-       TO = gp(7501),
-       zO = gp(12324),
-       OO = gp(37658);
+       px = "lavaPop",
+       zx = [dx, ux, px];
+     const jx = [...zx, ...Vk];
+     var tx = FD(38040),
+       ex = FD(7616),
+       yx = FD(12619),
+       hx = FD(38062);
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6467` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6507) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6467)

```diff
-           src: [...(0, zO.u)(pp).src],
+           src: [...(0, yx.z)(DD).src],
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6503` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6543) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6503)

```diff
-         (0, IZ.e)(pp, op, gp)
+         (0, uk.d)(DD, JD, FD)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6506` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6546) · [Before (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6506)

```diff
-     var lO = gp(41344);
+     var Sx = FD(41976);
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6518` → after: `L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6558) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6518)

```diff
-         this.hidesHud !== pp && (this.hidesHud = pp, Ng.b.set({
+         this.hidesHud !== DD && (this.hidesHud = DD, XF.e.set({
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6531` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6571) · [Before (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6531)

```diff
-       return qO ??= new bO(new lO.g(CO)), qO
+       return qx ??= new fx(new Sx.e(Ix)), qx
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6540` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6580) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6540)

```diff
-       Ng.b.get("scriptedCameraFacing") !== pp && Ng.b.set({
+       XF.e.get("scriptedCameraFacing") !== DD && XF.e.set({
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6544-L6549` → after: `L6584-L6589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6584-L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6584-L6589) · [Before (L6544-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6544-L6549)

```diff
-     var dO = gp(12488),
-       VO = gp(12404),
-       vO = gp(42964),
-       SO = gp(43269),
-       RO = gp(6047);
-     const FO = Object.entries(Cp.dc).reduce(((pp, op) => {
+     var Vx = FD(12805),
+       bx = FD(12728),
+       Tx = FD(43895),
+       ix = FD(44211),
+       mx = FD(6027);
+     const Kx = Object.entries(hD.nc).reduce(((DD, JD) => {
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6556` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6596) · [Before (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6556)

```diff
-       return 0 !== ((null !== (gp = pp.itemFlags[op]) && void 0 !== gp ? gp : 0) & Cp.yc.Stackable)
+       return 0 !== ((null !== (FD = DD.itemFlags[JD]) && void 0 !== FD ? FD : 0) & hD.Qc.Stackable)
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6571` → after: `L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6611) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6571)

```diff
-           return gp === Cp.Dc ? void 0 : gp
+           return FD === hD.Xc ? void 0 : FD
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6575` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6615) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6575)

```diff
-           const Zp = null !== (gp = pp.itemHarvests[op]) && void 0 !== gp ? gp : 0;
+           const kD = null !== (FD = DD.itemHarvests[JD]) && void 0 !== FD ? FD : 0;
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6580-L6581` → after: `L6620-L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6620-L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6620-L6621) · [Before (L6580-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6580-L6581)

```diff
-           const Tp = null !== (gp = pp.itemLevels[op]) && void 0 !== gp ? gp : Cp.Dc;
-           return Tp !== Cp.Dc ? Tp : null !== (Zp = (0, lz.harvestsNullLevelOf)(op)) && void 0 !== Zp ? Zp : void 0
+           const sD = null !== (FD = DD.itemLevels[JD]) && void 0 !== FD ? FD : hD.Xc;
+           return sD !== hD.Xc ? sD : null !== (kD = (0, LU.harvestsNullLevelOf)(JD)) && void 0 !== kD ? kD : void 0
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6602` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6642) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6602)

```diff
-           if (void 0 === op) throw new Error(`No item is named ${pp}, an item's root`);
+           if (void 0 === JD) throw new Error(`No item is named ${DD}, an item's root`);
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6613-L6620` → after: `L6653-L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6653-L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6653-L6660) · [Before (L6613-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6613-L6620)

```diff
-           blockFlags: JO(Tp, Cp.C.BYTES, Cp.C.flags),
-           blockHarvestTypes: JO(Tp, Cp.C.BYTES, Cp.C.harvestType),
-           blockHarvestLevels: JO(Tp, Cp.C.BYTES, Cp.C.harvestLevel),
-           blockAttachedTops: LO(Tp, Cp.C.BYTES, Cp.C.attachedTop),
-           itemFlags: JO(zp, Cp.zc.BYTES, Cp.zc.flags),
-           itemHarvests: JO(zp, Cp.zc.BYTES, Cp.zc.harvests),
-           itemLevels: JO(zp, Cp.zc.BYTES, Cp.zc.level)
-         }, (0, RO.k)(Object.freeze(Zp)), (0, SO.g)()
+           blockFlags: Nx(sD, hD.H.BYTES, hD.H.flags),
+           blockHarvestTypes: Nx(sD, hD.H.BYTES, hD.H.harvestType),
+           blockHarvestLevels: Nx(sD, hD.H.BYTES, hD.H.harvestLevel),
+           blockAttachedTops: ax(sD, hD.H.BYTES, hD.H.attachedTop),
+           itemFlags: Nx(UD, hD.Tc.BYTES, hD.Tc.flags),
+           itemHarvests: Nx(UD, hD.Tc.BYTES, hD.Tc.harvests),
+           itemLevels: Nx(UD, hD.Tc.BYTES, hD.Tc.level)
+         }, (0, mx.l)(Object.freeze(kD)), (0, ix.g)()
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6623-L6625` → after: `L6663-L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6663-L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6663-L6665) · [Before (L6623-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6623-L6625)

```diff
-         if ("number" === typeof pp) return void 0 === (0, RO.f)(pp) ? void 0 : pp;
-         const op = (0, RO.d)(pp);
-         return void 0 === op && yO.test(pp) ? void 0 === (0, RO.f)(+pp) ? void 0 : +pp : op
+         if ("number" === typeof DD) return void 0 === (0, mx.g)(DD) ? void 0 : DD;
+         const JD = (0, mx.e)(DD);
+         return void 0 === JD && Yx.test(DD) ? void 0 === (0, mx.g)(+DD) ? void 0 : +DD : JD
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6628` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6668) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6628)

```diff
-         if (!pp || pp === dO.c) return dO.g;
+         if (!DD || DD === Vx.e) return Vx.f;
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6630` → after: `L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6670) · [Before (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6630)

```diff
-         if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
+         if (void 0 === JD) throw new Error(`Item ${DD} not found in registry`);
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6634` → after: `L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6674) · [Before (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6634)

```diff
-         return 0 !== pp && void 0 !== (0, RO.f)(pp) ? this.metaOf(pp).rootId : pp
+         return 0 !== DD && void 0 !== (0, mx.g)(DD) ? this.metaOf(DD).rootId : DD
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6637` → after: `L6677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6677) · [Before (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6637)

```diff
-         return this.metas[pp] ??= (0, VO.j)((0, RO.f)(pp), pp, this.rootIdOf, (0, lz.rootMetaDescOf)(pp))
+         return this.metas[DD] ??= (0, bx.n)((0, mx.g)(DD), DD, this.rootIdOf, (0, LU.rootMetaDescOf)(DD))
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6640` → after: `L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6680) · [Before (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6640)

```diff
-         if (!pp || pp === dO.c) return 0;
+         if (!DD || DD === Vx.e) return 0;
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6642` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6682) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6642)

```diff
-         if (void 0 === op) throw new Error(`Invalid block name. You sent ${pp}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === JD) throw new Error(`Invalid block name. You sent ${DD}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6646` → after: `L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6686) · [Before (L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6646)

```diff
-         if (!pp || pp === dO.c) return dO.c;
+         if (!DD || DD === Vx.e) return Vx.e;
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6648-L6649` → after: `L6688-L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6688-L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6688-L6689) · [Before (L6648-L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6648-L6649)

```diff
-         if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
-         return (0, RO.f)(op)
+         if (void 0 === JD) throw new Error(`Item ${DD} not found in registry`);
+         return (0, mx.g)(JD)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6653` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6693) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6653)

```diff
-         if (pp === dO.c) return 0;
+         if (DD === Vx.e) return 0;
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6657-L6658` → after: `L6697-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6697-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6697-L6698) · [Before (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6657-L6658)

```diff
-             Zp = op > 0 ? (0, RO.d)(pp.slice(0, op)) : void 0;
-           gp = void 0 !== Zp && this.isBlockId(Zp) && (0, lz.rootMetaDescOf)(Zp) === pp ? Zp : void 0
+             kD = JD > 0 ? (0, mx.e)(DD.slice(0, JD)) : void 0;
+           FD = void 0 !== kD && this.isBlockId(kD) && (0, LU.rootMetaDescOf)(kD) === DD ? kD : void 0
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6661` → after: `L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6701) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6661)

```diff
-         if (!op) throw new Error(`Invalid block name. You sent ${pp}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!JD) throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6668` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6708) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6668)

```diff
-         return 0 !== pp && (0, RO.f)(pp) || dO.c
+         return 0 !== DD && (0, mx.g)(DD) || Vx.e
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6676` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6716) · [Before (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6676)

```diff
-           name: (0, RO.f)(op),
+           name: (0, mx.g)(JD),
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6686` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6726) · [Before (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6686)

```diff
-         if (vO.d.has(op)) {
+         if (Tx.e.has(JD)) {
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6688` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6728) · [Before (L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6688)

```diff
-             Zp = this.options.get((0, vO.e)(gp, op));
+             kD = this.options.get((0, Tx.h)(FD, JD));
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6702-L6703` → after: `L6742-L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6742-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6742-L6743) · [Before (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6702-L6703)

```diff
-           throw new Error(`ClientApi.${pp} is not available yet in the wasm client (${op})`)
-         }(`getItemStat("${pp}")`, `a table of the stat: the wasm client answers ${Object.keys(sO).join(", ")}`), op
+           throw new Error(`ClientApi.${DD} is not available yet in the wasm client (${JD})`)
+         }(`getItemStat("${DD}")`, `a table of the stat: the wasm client answers ${Object.keys(Mx).join(", ")}`), JD
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6708` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6748) · [Before (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6708)

```diff
-         return null !== Tp && void 0 !== Tp || "displayName" !== op ? Tp : this.getItemName(pp)
+         return null !== sD && void 0 !== sD || "displayName" !== JD ? sD : this.getItemName(DD)
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6714` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6754) · [Before (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6714)

```diff
-         return this.getClientOption(`${pp}GunStats`)
+         return this.getClientOption(`${DD}GunStats`)
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6721` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6761) · [Before (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6721)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Solid)
+         return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.Solid)
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6728` → after: `L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6768) · [Before (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6728)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Fluid)
+         return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.Fluid)
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6732` → after: `L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6772) · [Before (L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6732)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.PlaceOver)
+         return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.PlaceOver)
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6736` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6776) · [Before (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6736)

```diff
-         return null !== (op = this.props.blockAttachedTops[pp]) && void 0 !== op ? op : 0
+         return null !== (JD = this.props.blockAttachedTops[DD]) && void 0 !== JD ? JD : 0
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6753-L6755` → after: `L6793-L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6793-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6793-L6795) · [Before (L6753-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6753-L6755)

```diff
-               for (let pp = 0; pp + Cp.Jd.BYTES <= zp; pp += Cp.Jd.BYTES) Dp.push(Object.freeze({
-                 item: op.nameOfId(Cp.Jd.item(Op, pp)),
-                 amt: Cp.Jd.amount(Op, pp)
+               for (let DD = 0; DD + hD.ee.BYTES <= UD; DD += hD.ee.BYTES) dD.push(Object.freeze({
+                 item: JD.nameOfId(hD.ee.item(xD, DD)),
+                 amt: hD.ee.amount(xD, DD)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6775-L6781` → after: `L6815-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6815-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6815-L6821) · [Before (L6775-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6775-L6781)

```diff
-     var XO = gp(40889),
-       mO = gp(38154),
-       WO = gp(38556),
-       cO = gp(11990),
-       GO = gp(41261),
-       wO = gp(41886),
-       PO = gp(54222);
+     var gx = FD(41505),
+       vx = FD(38665),
+       Px = FD(39038),
+       lx = FD(12289),
+       Ox = FD(41869),
+       Qx = FD(42593),
+       Xx = FD(55327);
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6789` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6829) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6789)

```diff
-       return op.byteLength < jp.Zc ? op : op.subarray(0, jp.Zc - 1)
+       return JD.byteLength < eD.Oc ? JD : JD.subarray(0, eD.Oc - 1)
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6797` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6837) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6797)

```diff
-         this.keyframesVersion = HO, this.reloadFrom = null !== (pp = null === (op = this.view()) || void 0 === op ? void 0 : op.version) && void 0 !== pp ? pp : HO
+         this.keyframesVersion = wx, this.reloadFrom = null !== (DD = null === (JD = this.view()) || void 0 === JD ? void 0 : JD.version) && void 0 !== DD ? DD : wx
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6800` → after: `L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6840) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6800)

```diff
-         const op = 1 === this.deps.core.Fpp(pp);
+         const JD = 1 === this.deps.core.gDD(DD);
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6822` → after: `L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6862) · [Before (L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6822)

```diff
-         this.deps.replay.setCameraMode(PO.e.indexOf(pp))
+         this.deps.replay.setCameraMode(Xx.c.indexOf(DD))
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6826` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6866) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6826)

```diff
-         const op = Cp.u.replayViewPtr(this.deps.apiView(), 0);
+         const JD = hD.y.replayViewPtr(this.deps.apiView(), 0);
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6828-L6829` → after: `L6868-L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6868-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6868-L6869) · [Before (L6828-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6828-L6829)

```diff
-         const gp = new DataView(this.deps.buffer(), op, Cp.Dd.BYTES),
-           Zp = Cp.Dd.version(gp, 0),
+         const FD = new DataView(this.deps.buffer(), JD, hD.Yd.BYTES),
+           kD = hD.Yd.version(FD, 0),
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6832` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6872) · [Before (L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6832)

```diff
-         const zp = Cp.Dd.markIn(gp, 0),
+         const UD = hD.Yd.markIn(FD, 0),
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6835-L6840` → after: `L6875-L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6875-L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6875-L6880) · [Before (L6835-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6835-L6840)

```diff
-             state: Cp.Dd.state(gp, 0),
-             cameraMode: null !== (pp = PO.e[Cp.Dd.cameraMode(gp, 0)]) && void 0 !== pp ? pp : "recording",
-             Ll: Cp.Dd.Ll(gp, 0),
-             totalTicks: Cp.Dd.totalTicks(gp, 0),
-             speed: Cp.Dd.speed(gp, 0),
-             mark: zp === Cp.Ad ? null : {
+             state: hD.Yd.state(FD, 0),
+             cameraMode: null !== (DD = Xx.c[hD.Yd.cameraMode(FD, 0)]) && void 0 !== DD ? DD : "recording",
+             Yj: hD.Yd.Yj(FD, 0),
+             totalTicks: hD.Yd.totalTicks(FD, 0),
+             speed: hD.Yd.speed(FD, 0),
+             mark: UD === hD.Xd ? null : {
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6842` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6882) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6842)

```diff
-               outTick: Cp.Dd.markOut(gp, 0)
+               outTick: hD.Yd.markOut(FD, 0)
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6844` → after: `L6884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6884) · [Before (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6844)

```diff
-             editVersion: Cp.Dd.editVersion(gp, 0)
+             editVersion: hD.Yd.editVersion(FD, 0)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6852` → after: `L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6892) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6852)

```diff
-         const op = this.reloadFrom === HO && pp.state !== jp.Bd.Cropping && pp.state !== jp.Bd.None,
+         const JD = this.reloadFrom === wx && DD.state !== eD.md.Cropping && DD.state !== eD.md.None,
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6857` → after: `L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6897) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6857)

```diff
-         } = this.deps, Tp = Zp.Opp(), zp = Zp.nb(), Op = [];
+         } = this.deps, sD = kD.CDD(), UD = kD.Ot(), xD = [];
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6859` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6899) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6859)

```diff
-           const pp = new DataView(this.deps.buffer(), zp, Tp * jp.Oc);
+           const DD = new DataView(this.deps.buffer(), UD, sD * eD.Fc);
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6861` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6901) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6861)

```diff
-             const gp = op * jp.Oc,
+             const FD = JD * eD.Fc,
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6864-L6867` → after: `L6904-L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6904-L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6904-L6907) · [Before (L6864-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6864-L6867)

```diff
-               Ll: pp.getUint32(gp + jp.Vc, !0),
-               position: [Zp(jp.Rc), Zp(jp.Rc + 8), Zp(jp.Rc + 16)],
-               direction: [Zp(jp.Pc), Zp(jp.Pc + 8), Zp(jp.Pc + 16)],
-               easing: [Zp(jp.Qc), Zp(jp.Qc + 8), Zp(jp.Qc + 16), Zp(jp.Qc + 24)]
+               Yj: DD.getUint32(FD + eD.Nc, !0),
+               position: [kD(eD.Kc), kD(eD.Kc + 8), kD(eD.Kc + 16)],
+               direction: [kD(eD.Hc), kD(eD.Hc + 8), kD(eD.Hc + 16)],
+               easing: [kD(eD.Jc), kD(eD.Jc + 8), kD(eD.Jc + 16), kD(eD.Jc + 24)]
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6875` → after: `L6915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6915) · [Before (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6875)

```diff
-           op = [Cp.u.eye(pp, 0, 0), Cp.u.eye(pp, 0, 1), Cp.u.eye(pp, 0, 2)];
+           JD = [hD.y.eye(DD, 0, 0), hD.y.eye(DD, 0, 1), hD.y.eye(DD, 0, 2)];
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6879` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6919) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6879)

```diff
-         }(Cp.u.heading(pp, 0), Cp.u.pitch(pp, 0)))
+         }(hD.y.heading(DD, 0), hD.y.pitch(DD, 0)))
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6882` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6922) · [Before (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6882)

```diff
-         return this.deps.replay.setKeyframe(pp.Ll, Float64Array.from([...pp.position, ...pp.direction, ...pp.easing]))
+         return this.deps.replay.setKeyframe(DD.Yj, Float64Array.from([...DD.position, ...DD.direction, ...DD.easing]))
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6892` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6932) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6892)

```diff
-         return this.deps.replay.setMark(null !== (op = null === pp || void 0 === pp ? void 0 : pp.inTick) && void 0 !== op ? op : -1, null !== (gp = null === pp || void 0 === pp ? void 0 : pp.outTick) && void 0 !== gp ? gp : -1)
+         return this.deps.replay.setMark(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.inTick) && void 0 !== JD ? JD : -1, null !== (FD = null === DD || void 0 === DD ? void 0 : DD.outTick) && void 0 !== FD ? FD : -1)
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6909` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6949) · [Before (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6909)

```diff
-         return null !== gp && (0, Cp.rf)(gp, 0, pp, null === op ? uO : YO.encode(op))
+         return null !== FD && (0, hD.Of)(FD, 0, DD, null === JD ? Wx : Ax.encode(JD))
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6914` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6954) · [Before (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6914)

```diff
-         return null !== Tp && (0, Cp.lf)(Tp, 0, op, gp, zp, YO.encode(pp))
+         return null !== sD && (0, hD.Kf)(sD, 0, JD, FD, UD, Ax.encode(DD))
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6918` → after: `L6958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6958) · [Before (L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6918)

```diff
-         return null !== Tp && (0, Cp.uf)(Tp, 0, pp, op, Math.max(0, gp), YO.encode(Zp))
+         return null !== sD && (0, hD.Pf)(sD, 0, DD, JD, Math.max(0, FD), Ax.encode(kD))
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6926` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6966) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6926)

```diff
-                 return pp + gz.xb + (null !== (gp = null === op || void 0 === op ? void 0 : op.byteLength) && void 0 !== gp ? gp : 0)
+                 return DD + zU.Fb + (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.byteLength) && void 0 !== FD ? FD : 0)
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6933` → after: `L6973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6973) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6933)

```diff
-               Zp.setUint16(Tp, null !== (zp = null === Op || void 0 === Op ? void 0 : Op.byteLength) && void 0 !== zp ? zp : jp.Zc, !0), Tp += gz.xb, null !== Op && (gp.set(Op, Tp), Tp += Op.byteLength)
+               kD.setUint16(sD, null !== (UD = null === xD || void 0 === xD ? void 0 : xD.byteLength) && void 0 !== UD ? UD : eD.Oc, !0), sD += zU.Fb, null !== xD && (FD.set(xD, sD), sD += xD.byteLength)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6937` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6977) · [Before (L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6937)

```diff
-         return null !== zp && (0, Cp.of)(zp, 0, null !== (Zp = pp.id) && void 0 !== Zp ? Zp : Cp.Sc, null !== (Tp = op.id) && void 0 !== Tp ? Tp : Cp.Sc, Op)
+         return null !== UD && (0, hD.Nf)(UD, 0, null !== (kD = DD.id) && void 0 !== kD ? kD : hD.pd, null !== (sD = JD.id) && void 0 !== sD ? sD : hD.pd, xD)
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6948` → after: `L6988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6988) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6948)

```diff
-         this.deps.core.gpp()
+         this.deps.core.nDD()
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6961` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7001) · [Before (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6961)

```diff
-         this.deps = pp, this.state = Iz.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (op = pp.now) && void 0 !== op ? op : () => performance.now()
+         this.deps = DD, this.state = BU.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (JD = DD.now) && void 0 !== JD ? JD : () => performance.now()
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6972` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7012) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6972)

```diff
-         this.live && (this.viewerShown(!0 === (null === (op = (gp = this.deps).viewerOpen) || void 0 === op ? void 0 : op.call(gp))), this.deps.client.recorderSession(pp, (0, PO.h)()))
+         this.live && (this.viewerShown(!0 === (null === (JD = (FD = this.deps).viewerOpen) || void 0 === JD ? void 0 : JD.call(FD))), this.deps.client.recorderSession(DD, (0, Xx.g)()))
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6979` → after: `L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7019) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6979)

```diff
-         this.live && (this.state.recording || !0 !== (null === (pp = (op = this.deps).viewerOpen) || void 0 === pp ? void 0 : pp.call(op))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(jp.md.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (DD = (JD = this.deps).viewerOpen) || void 0 === DD ? void 0 : DD.call(JD))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eD.bd.ToggleRecording)) : this. … [truncated]
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6982` → after: `L7022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7022) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6982)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jp.md.SaveClip) : this.deps.notify(cO.c.appCantSave) : this.deps.notify(cO.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eD.bd.SaveClip) : this.deps.notify(lx.e.appCantSave) : this.deps.notify(lx.e.clippingNotOn)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6985` → after: `L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7025) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6985)

```diff
-         this.live && this.deps.client.recorderControl(pp ? jp.md.ViewerOpened : jp.md.ViewerClosed)
+         this.live && this.deps.client.recorderControl(DD ? eD.bd.ViewerOpened : eD.bd.ViewerClosed)
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7011` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7051) · [Before (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7011)

```diff
-         this.deps.client.recorderOption(pp, void 0 === op || null === op ? null : null !== (gp = JSON.stringify(op)) && void 0 !== gp ? gp : null)
+         this.deps.client.recorderOption(DD, void 0 === JD || null === JD ? null : null !== (FD = JSON.stringify(JD)) && void 0 !== FD ? FD : null)
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7040` → after: `L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7080) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7040)

```diff
-         } = this.deps, Tp = cO.c;
+         } = this.deps, sD = lx.e;
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7042` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7082) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7042)

```diff
-           case jp.ld.RecordingStarted:
+           case eD.Zc.RecordingStarted:
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7049-L7050` → after: `L7089-L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7089-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7089-L7090) · [Before (L7049-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7049-L7050)

```diff
-           case jp.ld.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Zp(Tp.recordingStopped), this.saveState(jp.td.Recording, "saving");
+           case eD.Zc.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && kD(sD.recordingStopped), this.saveState(eD.gd.Recording, "saving");
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7052` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7092) · [Before (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7052)

```diff
-           case jp.ld.RecordingDiscarded:
+           case eD.Zc.RecordingDiscarded:
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7055` → after: `L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7095) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7055)

```diff
-           case jp.ld.RecordingTurnedOff:
+           case eD.Zc.RecordingTurnedOff:
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7058` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7098) · [Before (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7058)

```diff
-           case jp.ld.LimitReached:
+           case eD.Zc.LimitReached:
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7061-L7062` → after: `L7101-L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7101-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7101-L7102) · [Before (L7061-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7061-L7062)

```diff
-           case jp.ld.ClipSaved:
-             this.saveState(jp.td.Clip, "saving");
+           case eD.Zc.ClipSaved:
+             this.saveState(eD.gd.Clip, "saving");
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7064` → after: `L7104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7104) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7064)

```diff
-           case jp.ld.ClipEmpty:
+           case eD.Zc.ClipEmpty:
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7067` → after: `L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7107) · [Before (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7067)

```diff
-           case jp.ld.ClippingNotOn:
+           case eD.Zc.ClippingNotOn:
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7070` → after: `L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7110) · [Before (L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7070)

```diff
-           case jp.ld.Disallowed:
+           case eD.Zc.Disallowed:
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7073` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7113) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7073)

```diff
-           case jp.ld.ClippingOn:
+           case eD.Zc.ClippingOn:
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7080` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7120) · [Before (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7080)

```diff
-           case jp.ld.ClippingOff:
+           case eD.Zc.ClippingOff:
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7087` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7127) · [Before (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7087)

```diff
-           case jp.ld.ClipSettingsChanged:
+           case eD.Zc.ClipSettingsChanged:
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7093` → after: `L7133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7133) · [Before (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7093)

```diff
-           case jp.ld.SaveBusy:
+           case eD.Zc.SaveBusy:
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7096` → after: `L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7136) · [Before (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7096)

```diff
-           case jp.ld.CloseViewerFirst:
+           case eD.Zc.CloseViewerFirst:
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7101-L7102` → after: `L7141-L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7141-L7142) · [Before (L7101-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7101-L7102)

```diff
-         if (!this.deps.canDownload()) return this.saveState(pp, "failed"), void this.deps.notify(cO.c.appCantSave);
-         this.deps.download(op), this.saveState(pp, "done"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipSaved : cO.c.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(DD, "failed"), void this.deps.notify(lx.e.appCantSave);
+         this.deps.download(JD), this.saveState(DD, "done"), this.deps.notify(DD === eD.gd.Clip ? lx.e.clipSaved : lx.e.recordingSaved)
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7105` → after: `L7145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7145) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7105)

```diff
-         this.saveState(pp, "failed"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipFailed : cO.c.recordingFailed)
+         this.saveState(DD, "failed"), this.deps.notify(DD === eD.gd.Clip ? lx.e.clipFailed : lx.e.recordingFailed)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7108` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7148) · [Before (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7108)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Iz.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(BU.e)
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7130` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7170) · [Before (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7130)

```diff
-         if (op + gz.xb > gp) return null;
+         if (JD + zU.Fb > FD) return null;
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7132` → after: `L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7172) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7132)

```diff
-         if (op += gz.xb, Zp !== jp.Zc) {
+         if (JD += zU.Fb, kD !== eD.Oc) {
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7137` → after: `L7177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7177) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7137)

```diff
-       return op === gp ? Tp : null
+       return JD === FD ? sD : null
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7154` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7194) · [Before (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7154)

```diff
-               case jp.ud.Cleared:
+               case eD.kd.Cleared:
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7156` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7196) · [Before (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7156)

```diff
-               case jp.ud.Text:
+               case eD.kd.Text:
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7158` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7198) · [Before (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7158)

```diff
-               case jp.ud.Int:
+               case eD.kd.Int:
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7160` → after: `L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7200) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7160)

```diff
-               case jp.ud.Double:
+               case eD.kd.Double:
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7175` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7215) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7175)

```diff
-               case jp.yd.FlyingText: {
+               case eD.ld.FlyingText: {
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7179-L7180` → after: `L7219-L7220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7219-L7220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7219-L7220) · [Before (L7179-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7179-L7180)

```diff
-                   Xp: gp,
-                   np: Zp,
+                   Ok: FD,
+                   lk: kD,
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7185` → after: `L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7225) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7185)

```diff
-               case jp.yd.PlayerKilled: {
+               case eD.ld.PlayerKilled: {
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7195` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7235) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7195)

```diff
-               case jp.yd.Killfeed: {
+               case eD.ld.Killfeed: {
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7237` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7277) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7237)

```diff
-       return (pp, op, zp, Op) => !(pp < jp.ab.ReplayFailed || pp > jp.ab.RecorderEvent) && (gp = op, Zp = !0, (0, Cp._d)(pp, op, zp, Op, Tp) && Zp)
+       return (DD, JD, UD, xD) => !(DD < eD.cb.ReplayFailed || DD > eD.cb.RecorderEvent) && (FD = JD, kD = !0, (0, hD.ye)(DD, JD, UD, xD, sD) && kD)
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7253` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7293) · [Before (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7253)

```diff
-               if (Tp + jp.Z > gp.byteLength) throw new Error(`the recorder module's events end mid-head at ${Tp}`);
+               if (sD + eD._ > FD.byteLength) throw new Error(`the recorder module's events end mid-head at ${sD}`);
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7257-L7259` → after: `L7297-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7297-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7297-L7299) · [Before (L7257-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7257-L7259)

```diff
-                 Dp = Tp + jp.Z;
-               if (Dp + Op > gp.byteLength || !op(zp, Zp, Dp, Op)) throw new Error(`the recorder module wrote a malformed event ${zp} (${Op} bytes) at ${Tp}`);
-               Tp = Dp + (0, jp.Fe)(Op)
+                 dD = sD + eD._;
+               if (dD + xD > FD.byteLength || !JD(UD, kD, dD, xD)) throw new Error(`the recorder module wrote a malformed event ${UD} (${xD} bytes) at ${sD}`);
+               sD = dD + (0, eD.ve)(xD)
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7277` → after: `L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7317) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7277)

```diff
-         const gp = null !== (op = this.parts.get(pp.save)) && void 0 !== op ? op : [];
+         const FD = null !== (JD = this.parts.get(DD.save)) && void 0 !== JD ? JD : [];
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7301` → after: `L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7341) · [Before (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7301)

```diff
-       return gp.e(83).then((() => gp(65156)))
+       return FD.e(86).then((() => FD(66135)))
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7322` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7362) · [Before (L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7322)

```diff
-           canDownload: null !== (op = pp.canDownload) && void 0 !== op ? op : () => !0,
+           canDownload: null !== (JD = DD.canDownload) && void 0 !== JD ? JD : () => !0,
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7328` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7368) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7328)

```diff
-             op === jp.td.Edited ? null === (Zp = this.viewer) || void 0 === Zp || Zp.saveDone(gp) : this.recorder.fileReady(op, gp)
+             JD === eD.gd.Edited ? null === (kD = this.viewer) || void 0 === kD || kD.saveDone(FD) : this.recorder.fileReady(JD, FD)
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7360` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7400) · [Before (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7360)

```diff
-               case jp.ld.FileDiscarded:
+               case eD.Zc.FileDiscarded:
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7363` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7403) · [Before (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7363)

```diff
-               case jp.ld.SaveFailed:
+               case eD.Zc.SaveFailed:
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7366` → after: `L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7406) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7366)

```diff
-               case jp.ld.SaveBusy:
+               case eD.Zc.SaveBusy:
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7389` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7429) · [Before (L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7389)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (pp = this.deps.loadViewer) && void 0 !== pp ? pp : pD)().catch((pp => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (DD = this.deps.loadViewer) && void 0 !== DD ? DD : pd)().catch((DD => {
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7407` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7447) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7407)

```diff
-           pp > 0 && this.recorder.Ll()
+           DD > 0 && this.recorder.Yj()
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7419` → after: `L7459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7459) · [Before (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7419)

```diff
-         pp === jp.td.Edited ? null === (op = this.viewer) || void 0 === op || op.saveFailed(!1) : this.recorder.failed(pp)
+         DD === eD.gd.Edited ? null === (JD = this.viewer) || void 0 === JD || JD.saveFailed(!1) : this.recorder.failed(DD)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7422-L7425` → after: `L7462-L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7462-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7462-L7465) · [Before (L7422-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7422-L7425)

```diff
-     var gD = gp(42921),
-       ZD = gp(42936),
-       TD = gp(7427),
-       zD = gp(43105);
+     var jd = FD(43855),
+       td = FD(43873),
+       ed = FD(7553),
+       yd = FD(44037);
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7432` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7472) · [Before (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7432)

```diff
-         const gp = (0, Fg.n)(0, performance.now()),
+         const FD = (0, fF.l)(0, performance.now()),
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7434-L7435` → after: `L7474-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7474-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7474-L7475) · [Before (L7434-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7434-L7435)

```diff
-         (0, zD.k)((() => {
-           (0, Fg.u)(jp.Cb.MouseDown, 0, 0, 0, gp), (0, Fg.u)(jp.Cb.MouseMove, 0, pp * Zp, op * Zp, 0), (0, Fg.u)(jp.Cb.MouseUp, 0, 0, 0, gp)
+         (0, yd.i)((() => {
+           (0, fF.s)(eD.zb.MouseDown, 0, 0, 0, FD), (0, fF.s)(eD.zb.MouseMove, 0, DD * kD, JD * kD, 0), (0, fF.s)(eD.zb.MouseUp, 0, 0, 0, FD)
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7440` → after: `L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7480) · [Before (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7440)

```diff
-         this.analogue[0] = null !== (op = null === pp || void 0 === pp ? void 0 : pp.x) && void 0 !== op ? op : 0, this.analogue[1] = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.y) && void 0 !== gp ? gp : 0, this.send()
+         this.analogue[0] = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.x) && void 0 !== JD ? JD : 0, this.analogue[1] = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.y) && void 0 !== FD ? FD : 0, this.send()
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7443-L7444` → after: `L7483-L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7483-L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7483-L7484) · [Before (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7443-L7444)

```diff
-         const gp = "freeCamUp" === pp ? Cp.Tb.Up : Cp.Tb.Down;
-         this.keys = op ? this.keys | gp : this.keys & ~gp, this.send()
+         const FD = "freeCamUp" === DD ? hD.bc.Up : hD.bc.Down;
+         this.keys = JD ? this.keys | FD : this.keys & ~FD, this.send()
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7451` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7491) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7451)

```diff
-         this.unsent = null !== pp && !(0, Cp.ue)(pp, 0, this.analogue, this.keys)
+         this.unsent = null !== DD && !(0, hD.Re)(DD, 0, this.analogue, this.keys)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7454-L7461` → after: `L7494-L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7494-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7494-L7500) · [Before (L7454-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7454-L7461)

```diff
-     var DD = gp(6319),
-       aD = gp(1198),
-       BD = gp(988),
-       ID = gp(106),
-       lD = gp(12030),
-       bD = gp(38057),
-       jD = gp(11867),
-       qD = gp(5657);
+     var rd = FD(6343),
+       Gd = FD(1119),
+       Bd = FD(105),
+       Ld = FD(12324),
+       Sd = FD(38566),
+       fd = FD(12156),
+       nd = FD(5625);
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7464-L7465` → after: `L7503-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7503-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7503-L7504) · [Before (L7464-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7464-L7465)

```diff
-       const pp = Ng.b.get("clientEscMenuOptions"),
-         op = (0, aD.r)(pp);
+       const DD = XF.e.get("clientEscMenuOptions"),
+         JD = (0, Gd.u)(DD);
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7467` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7506) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7467)

```diff
-         mouse: (0, ID.isMobile)() ? op : pp.mouseSensitivity,
+         mouse: (0, Bd.isMobile)() ? JD : DD.mouseSensitivity,
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7469` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7508) · [Before (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7469)

```diff
-         fovPercent: (0, aD.l)(pp)
+         fovPercent: (0, Gd.m)(DD)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7474` → after: `L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7513) · [Before (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7474)

```diff
-       const pp = (0, lD.e)(),
+       const DD = (0, Ld.d)(),
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7476` → after: `L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7515) · [Before (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7476)

```diff
-       return op > 0 ? pp / op : 1
+       return JD > 0 ? DD / JD : 1
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7481` → after: `L7520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7520) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7481)

```diff
-         pp.setSoundPrefs(Ng.b.get("soundVolume"), Ng.b.get("soundOnFromAd"))
+         DD.setSoundPrefs(XF.e.get("soundVolume"), XF.e.get("soundOnFromAd"))
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7490` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7529) · [Before (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7490)

```diff
-         } = Ng.b.get("clientEscMenuOptions"), Op = {
+         } = XF.e.get("clientEscMenuOptions"), xD = {
```
