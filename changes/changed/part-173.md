# Changed — Bundle Modifications Report (Part 173 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `173 / 235` (**422** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 172](part-172.md) · [Part 174 →](part-174.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (276 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 132. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731-L732` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L731-L732) · [Before (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L731-L732)

```diff
-         const sF = FF.bB;
-         sF.fogMode = 3, sF.fogStart = cF, sF.fogEnd = IF, sF.fogColor.set(KF[0], KF[1], KF[2])
+         const as = ss.mO;
+         as.fogMode = 3, as.fogStart = Ms, as.fogEnd = qs, as.fogColor.set(Ps[0], Ps[1], Ps[2])
```

#### 133. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       XoF: function(FF, cF, IF) {
-         return FF.engine.Lz >= 2 && !FF.yoF && (FF.yoF = new TF(FF.bB, FF.loF)), xc(FF.bB, FF.yoF, cF, IF)
+       izs: function(ss, Ms, qs) {
+         return ss.engine.tO >= 2 && !ss.Dzs && (ss.Dzs = new xs(ss.mO, ss.Zzs)), nM(ss.mO, ss.Dzs, Ms, qs)
```

#### 134. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       UoF: function(FF, cF) {
-         FF.bB.uC.forEach((IF => {
-           if (IF instanceof qF) return void IF.EIF(cF, FF.Nk.rQ);
+       Qzs: function(ss, Ms) {
+         ss.mO.DH.forEach((qs => {
+           if (qs instanceof Is) return void qs.oPs(Ms, ss.Wd.Cd);
```

#### 135. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             KF.worldOffset.x = -FF.Nk.rQ[0], KF.worldOffset.y = -FF.Nk.rQ[1], KF.worldOffset.z = -FF.Nk.rQ[2]
+             Ps.worldOffset.x = -ss.Wd.Cd[0], Ps.worldOffset.y = -ss.Wd.Cd[1], Ps.worldOffset.z = -ss.Wd.Cd[2]
```

#### 136. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const KF = new iF.d(cF, FF.bB, null, void 0, void 0, !1);
-         return (0, ZF.f)(cF, IF, FF.bB, KF), KF
+         const Ps = new gs.c(Ms, ss.mO, null, void 0, void 0, !1);
+         return (0, Ns.f)(Ms, qs, ss.mO, Ps), Ps
```

#### 137. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       oB: zc,
-       HoF: function(FF, cF) {
-         return Pc.origin.vy(cF.origin), Pc.direction.vy(cF.direction), Pc.length = cF.length, Pc.epsilon = cF.epsilon, Pc.HoF(FF, !1, void 0, !1, void 0, !0).pickedPoint
+       sJ: iM,
+       Uzs: function(ss, Ms) {
+         return xM.origin.uL(Ms.origin), xM.direction.uL(Ms.direction), xM.length = Ms.length, xM.epsilon = Ms.epsilon, xM.Uzs(ss, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 138. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   44494: (FF, cF, IF) => {
+   44612: (ss, Ms, qs) => {
```

#### 139. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L761-L763` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L761-L763) · [Before (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L761-L763)

```diff
-       d: () => hF,
-       h: () => VF,
-       i: () => EF
+       c: () => Cs,
+       e: () => Gs,
+       h: () => rs
```

#### 140. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765-L774` → after: `L765-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L773) · [Before (L765-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L774)

```diff
-     var KF = IF(43718),
-       sF = IF(44499),
-       AF = IF(44553),
-       uF = IF(44508),
-       iF = IF(40813),
-       bF = IF(40816),
-       oF = IF(40821),
-       rF = IF(40825),
-       GF = IF(40298),
-       kF = IF(40249),
+     var Ps = qs(43793),
+       as = qs(44620),
+       Ys = qs(44655),
+       bs = qs(44622),
+       gs = qs(40862),
+       vs = qs(40868),
+       Fs = qs(40877),
+       zs = qs(40880),
+       Xs = qs(40296),
```

#### 141. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L776-L779` → after: `L775-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L775-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L775-L779) · [Before (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L776-L779)

```diff
-       YF = IF(44512),
-       zF = IF(40220),
-       BF = IF(40239),
-       JF = IF(40205);
+       os = qs(40260),
+       Bs = qs(44628),
+       Os = qs(40229),
+       is = qs(40248),
+       Ds = qs(40215);
```

#### 142. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L782-L783)

```diff
-       return Object.assign((function(FF, IF, KF, sF) {
-         return cF(this.featureState, FF, IF, KF, sF)
+       return Object.assign((function(ss, qs, Ps, as) {
+         return Ms(this.featureState, ss, qs, Ps, as)
```

#### 143. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L785)

```diff
-         fG: FF
+         jz: ss
```

#### 144. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L790)

```diff
-       const cF = class extends YF.c {
+       const Ms = class extends Bs.b {
```

#### 145. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793)

```diff
-             const KF = (0, BF.gb)(cF),
-               sF = KF && (0, BF.C)(KF, FF.name);
+             const Ps = (0, is.eb)(Ms),
+               as = Ps && (0, is.x)(Ps, ss.name);
```

#### 146. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L795)

```diff
-             super(cF, FF.name, FF.priority, sF ? sF.defines : FF.defines(...uF), !1), this.featureState = void 0, this.featureState = IF, this._pluginManager._addPlugin(this), this._enable(!0), (0, BF.D)(this._material, FF, this.featureState, this._pluginDefineNames)
+             super(Ms, ss.name, ss.priority, as ? as.defines : ss.defines(...bs), !1), this.featureState = void 0, this.featureState = qs, this._pluginManager._addPlugin(this), this._enable(!0), (0, is.y)(this._material, ss, this.featureState, this._pluginDefineNames)
```

#### 147. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L804-L805` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L804-L805) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L804-L805)

```diff
-         IF = (0, zF.j)(FF);
-       for (const [KF, sF] of Object.entries(zF.e)) {
+         qs = (0, Os.f)(ss);
+       for (const [Ps, as] of Object.entries(Os.b)) {
```

#### 148. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L809)

```diff
-           Object.defineProperty(cF.prototype, sF, {
+           Object.defineProperty(Ms.prototype, as, {
```

#### 149. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L818-L821` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821) · [Before (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821)

```diff
-     class tF extends(VF(iF.c)) {}
-     var RF = IF(43286),
-       pF = IF(44520),
-       fF = IF(44522);
+     class Zs extends(Gs(gs.b)) {}
+     var Us = qs(43349),
+       Qs = qs(44631),
+       Ws = qs(44635);
```

#### 150. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L827-L828` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L827-L828) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L827-L828)

```diff
-         } = FF[0].getSize(), sF = FF.map(((FF, IF) => {
-           var sF;
+         } = ss[0].getSize(), as = ss.map(((ss, qs) => {
+           var as;
```

#### 151. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L832)

```diff
-             pixels: uF && uF.byteLength === KF * KF * AF * 4 ? uF : null !== (sF = eF.get(FF.getInternalTexture())) && void 0 !== sF ? sF : FF._readPixelsSync(),
+             pixels: bs && bs.byteLength === Ps * Ps * Ys * 4 ? bs : null !== (as = cs.get(ss.getInternalTexture())) && void 0 !== as ? as : ss._readPixelsSync(),
```

#### 152. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L835)

```diff
-         })), AF = Math.min(IF.gY().getCaps().texture2DArrayMaxLayerCount, 256), iF = (0, fF.e)(sF, KF, AF).map((FF => {
+         })), Ys = Math.min(qs.hB().getCaps().texture2DArrayMaxLayerCount, 256), gs = (0, Ws.d)(as, Ps, Ys).map((ss => {
```

#### 153. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L838)

```diff
-             layers: sF
+             layers: as
```

#### 154. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L841-L842` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L841-L842) · [Before (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L841-L842)

```diff
-             atlas: new pF.e(cF, KF, KF, sF, RF.d.TEXTUREFORMAT_RGBA, IF, !0, !1, uF.b.NEAREST_NEAREST_MIPLINEAR),
-             layers: sF
+             atlas: new Qs.e(Ms, Ps, Ps, as, Us.b.TEXTUREFORMAT_RGBA, qs, !0, !1, bs.e.NEAREST_NEAREST_MIPLINEAR),
+             layers: as
```

#### 155. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L848)

```diff
-             const IF = cF.createRawTexture(new Uint8Array(4), 1, 1, RF.d.TEXTUREFORMAT_RGBA, !1, !1, uF.b.NEAREST_SAMPLINGMODE);
+             const qs = Ms.createRawTexture(new Uint8Array(4), 1, 1, Us.b.TEXTUREFORMAT_RGBA, !1, !1, bs.e.NEAREST_SAMPLINGMODE);
```

#### 156. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L850)

```diff
-           }(KF, IF.gY()), eF.set(KF, sF[cF].pixels))
+           }(Ps, qs.hB()), cs.set(Ps, as[Ms].pixels))
```

#### 157. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856)

```diff
-     var DF = IF(40827);
-     class LF extends(VF(bF.h)) {
+     var Ss = qs(40883);
+     class ps extends(Gs(vs.l)) {
```

#### 158. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L861)

```diff
-               console.error(`Failed to build the texture arrays, at atlas ${cF}`, FF)
+               console.error(`Failed to build the texture arrays, at atlas ${Ms}`, ss)
```

#### 159. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L864)

```diff
-         })), (0, DF.h)(cF, FF.shaderLanguage)
+         })), (0, Ss.l)(Ms, ss.shaderLanguage)
```

#### 160. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L870)

```diff
-             height: sF
+             height: as
```

#### 161. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L873)

```diff
-         if (!IF.useWebGL2) return void(0, DF.f)(this._material, IF, cF, KF, Math.round(sF / KF), AF);
+         if (!qs.useWebGL2) return void(0, Ss.g)(this._material, qs, Ms, Ps, Math.round(as / Ps), Ys);
```

#### 162. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L875-L876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L875-L876) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L875-L876)

```diff
-         const uF = await MF(this.mirrors, IF.sources, this._material.vN());
-         (0, DF.b)(this._material, IF, uF, KF, AF)
+         const bs = await Es(this.mirrors, qs.sources, this._material.kN());
+         (0, Ss.d)(this._material, qs, bs, Ps, Ys)
```

#### 163. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L879-L888` → after: `L879-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888) · [Before (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888)

```diff
-     var CF = IF(44528),
-       xF = IF(43773),
-       aF = IF(40068),
-       qF = IF(44536),
-       PF = IF(43880),
-       TF = IF(43762),
-       dF = IF(44479),
-       XF = IF(40491),
-       yF = IF(44545);
-     class lF extends CF.c {
+     var Hs = qs(44641),
+       Ks = qs(43846),
+       ns = qs(40063),
+       Is = qs(44644),
+       ks = qs(43956),
+       xs = qs(43834),
+       Ls = qs(44585),
+       Ts = qs(40509),
+       ls = qs(44650);
+     class As extends Hs.e {
```

#### 164. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L900-L901)

```diff
-       zG: CF.c,
-       VertexBuffer: CF.f,
+       hz: Hs.e,
+       VertexBuffer: Hs.i,
```

#### 165. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L903)

```diff
-       vY: aF.vY,
+       uB: ns.uB,
```

#### 166. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L905-L907` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L905-L907) · [Before (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L905-L907)

```diff
-       SubMesh: TF.e,
-       VertexData: PF.d,
-       MirroredGeometry: yF.e,
+       SubMesh: xs.c,
+       VertexData: ks.e,
+       MirroredGeometry: ls.d,
```

#### 167. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L909) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L909)

```diff
-       plainMeshFromArrays: yF.j
+       plainMeshFromArrays: ls.h
```

#### 168. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L911)

```diff
-     (0, XF.f)(HF);
+     (0, Ts.h)(fs);
```

#### 169. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L919-L921` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921) · [Before (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921)

```diff
-           const KF = (0, BF.gb)(FF);
-           KF && (KF.disableLighting = !0, (0, BF.fb)(KF))
-         }(0, OF.l)(FF)
+           const Ps = (0, is.eb)(ss);
+           Ps && (Ps.disableLighting = !0, (0, is.bb)(Ps))
+         }(0, Rs.h)(ss)
```

#### 170. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L924)

```diff
-         (0, OF.p)(this._material), super.dispose(FF)
+         (0, Rs.i)(this._material), super.dispose(ss)
```

#### 171. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L932` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L932) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L932)

```diff
-         g: sF,
+         g: as,
```

#### 172. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L935)

```diff
-       0 === IF && 0 === sF && 0 === AF && (FF.SPECULARTERM = !1)
+       0 === qs && 0 === as && 0 === Ys && (ss.SPECULARTERM = !1)
```

#### 173. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L939-L942` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L939-L942) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L939-L942)

```diff
-     var mF = IF(40261),
-       nF = IF(40503);
-     const ZF = new RegExp(`^#define ${oF.d}\\s*$`, "m");
-     class jF extends(VF(oF.j)) {
+     var es = qs(40267),
+       hs = qs(40519);
+     const Ns = new RegExp(`^#define ${Fs.b}\\s*$`, "m");
+     class us extends(Gs(Fs.i)) {
```

#### 174. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L944)

```diff
-         super(FF, cF), this.lY = !1, cF.ditherOnlyWhileFading && (nF.d.add(FF), this.prewarmDitherTwins(FF))
+         super(ss, Ms), this.kB = !1, Ms.ditherOnlyWhileFading && (hs.c.add(ss), this.prewarmDitherTwins(ss))
```

#### 175. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L951)

```diff
-             subMesh: sF
+             subMesh: as
```

#### 176. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L955-L956` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L955-L956) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L955-L956)

```diff
-           const AF = null === sF || void 0 === sF ? void 0 : sF.getMesh();
-           AF && !ZF.test(KF.defines) && FF.vN().onAfterRenderObservable.addOnce((() => {
+           const Ys = null === as || void 0 === as ? void 0 : as.getMesh();
+           Ys && !Ns.test(Ps.defines) && ss.kN().onAfterRenderObservable.addOnce((() => {
```

#### 177. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L962-L963` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L962-L963) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L962-L963)

```diff
-         if (this.lY || FF.Ix()) return !1;
-         const cF = new TF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
+         if (this.kB || ss.WK()) return !1;
+         const Ms = new xs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
```

#### 178. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L973)

```diff
-         this.lY = !0, super.dispose(FF)
+         this.kB = !0, super.dispose(ss)
```

#### 179. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L976)

```diff
-     class NF extends(VF(GF.e)) {}
+     class Vs extends(Gs(Xs.d)) {}
```

#### 180. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L982)

```diff
-     EF(iF.c, tF), EF(bF.h, LF), EF(oF.j, jF), EF(rF.i, UF), EF(GF.e, NF), (0, kF.e)({
+     rs(gs.b, Zs), rs(vs.l, ps), rs(Fs.i, us), rs(zs.i, ys), rs(Xs.d, Vs), (0, ds.c)({
```

#### 181. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L985)

```diff
-         return (0, mF.v)(FF, IF), IF.detailMap._pluginDefineNames
+         return (0, es.s)(ss, qs), qs.detailMap._pluginDefineNames
```

#### 182. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L988)

```diff
-         (0, mF.Y)(FF.mirror, cF, IF)
+         (0, es.P)(ss.mirror, Ms, qs)
```

#### 183. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L992)

```diff
-         if (!KF) throw new Error(`${cF.feature.name} has no plugin class (registerPluginClass)`);
+         if (!Ps) throw new Error(`${Ms.feature.name} has no plugin class (registerPluginClass)`);
```

#### 184. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L998)

```diff
-           noMipmap: sF,
+           noMipmap: as,
```

#### 185. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1005-L1006)

```diff
-           const IF = new uF.b(KF, cF, sF, AF, iF);
-           return Object.assign(IF, oF), void(0, QF.J)(FF, IF)
+           const qs = new bs.e(Ps, Ms, as, Ys, gs);
+           return Object.assign(qs, Fs), void(0, os.K)(ss, qs)
```

#### 186. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1011)

```diff
-               cF(new Error(`${bF.context}: ${(null===IF||void 0===IF?void 0:IF.message)||FF||"Failed to load texture"}`))
+               Ms(new Error(`${vs.context}: ${(null===qs||void 0===qs?void 0:qs.message)||ss||"Failed to load texture"}`))
```

#### 187. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1020) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1020)

```diff
-             noMipmap: sF,
+             noMipmap: as,
```

#### 188. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1028-L1029` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1028-L1029) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1028-L1029)

```diff
-           JF = new uF.b(null, cF, BF);
-         mF.y.set(JF, GF), Object.assign(JF, oF), JF.updateURL(KF, YF);
+           Ds = new bs.e(null, Ms, is);
+         es.u.set(Ds, Xs), Object.assign(Ds, Fs), Ds.updateURL(Ps, Bs);
```

#### 189. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1031)

```diff
-         SF && (SF.label = zF), FF.uvSet = JF.coordinatesIndex, FF.matrix.set((0, mF.S)(JF)), (0, QF.J)(FF, JF)
+         ts && (ts.label = Os), ss.uvSet = Ds.coordinatesIndex, ss.matrix.set((0, es.M)(Ds)), (0, os.K)(ss, Ds)
```

#### 190. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1042-L1045` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1042-L1045) · [Before (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1042-L1045)

```diff
-         } = FF.sampler, rF = oF === (0, QF.C)(iF) ? null : () => {
-           (0, mF.R)(GF, oF)
-         }, GF = new sF.e(KF, cF, null, iF, AF, rF, null, (0, QF.A)(bF));
-         GF.coordinatesMode = uF.b.SKYBOX_MODE, (0, QF.J)(FF, GF)
+         } = ss.sampler, zs = Fs === (0, os.B)(gs) ? null : () => {
+           (0, es.K)(Xs, Fs)
+         }, Xs = new as.e(Ps, Ms, null, gs, Ys, zs, null, (0, os.A)(vs));
+         Xs.coordinatesMode = bs.e.SKYBOX_MODE, (0, os.K)(ss, Xs)
```

#### 191. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1050)

```diff
-           height: sF,
+           height: as,
```

#### 192. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1054)

```diff
-           wrap: rF = uF.b.CLAMP_ADDRESSMODE
+           wrap: zs = bs.e.CLAMP_ADDRESSMODE
```

#### 193. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1056)

```diff
-         const GF = new AF.b(cF, {
+         const Xs = new Ys.c(Ms, {
```

#### 194. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1058)

```diff
-           height: sF
+           height: as
```

#### 195. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1061-L1062` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1061-L1062) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1061-L1062)

```diff
-         const kF = (0, mF.G)(GF);
-         return (0, mF.I)(kF, GF), kF
+         const ds = (0, es.z)(Xs);
+         return (0, es.A)(ds, Xs), ds
```

#### 196. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066)

```diff
-   44545: (FF, cF, IF) => {
+   44650: (ss, Ms, qs) => {
```

#### 197. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1068)

```diff
-       e: () => rF,
+       d: () => zs,
```

#### 198. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1070)

```diff
-       j: () => kF
+       h: () => ds
```

#### 199. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1072-L1079` → after: `L1072-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1072-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1072-L1079) · [Before (L1072-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1072-L1079)

```diff
-     var KF = IF(44528),
-       sF = IF(43527),
-       AF = IF(43773),
-       uF = IF(43884),
-       iF = IF(44536),
-       bF = IF(43880),
-       oF = IF(40381);
-     class rF extends uF.d {
+     var Ps = qs(44641),
+       as = qs(43604),
+       Ys = qs(43846),
+       bs = qs(43961),
+       gs = qs(44644),
+       vs = qs(43956),
+       Fs = qs(40394);
+     class zs extends bs.e {
```

#### 200. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1087)

```diff
-         (0, oF.k)(FF), this.model = FF, null === (cF = this.onLinked) || void 0 === cF || cF.call(this, FF)
+         (0, Fs.f)(ss), this.model = ss, null === (Ms = this.onLinked) || void 0 === Ms || Ms.call(this, ss)
```

#### 201. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1092-L1093` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1092-L1093) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1092-L1093)

```diff
-         for (const sF of Object.values(this._vertexBuffers))
-           if (!sF.getIsInstanced()) {
+         for (const as of Object.values(this._vertexBuffers))
+           if (!as.getIsInstanced()) {
```

#### 202. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1099)

```diff
-             } = sF;
+             } = as;
```

#### 203. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1101-L1102` → after: `L1101-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1101-L1102) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1101-L1102)

```diff
-               kind: sF.getKind(),
-               data: sF.getData(),
+               kind: as.getKind(),
+               data: as.getData(),
```

#### 204. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1105)

```diff
-               components: sF.getSize(),
+               components: as.getSize(),
```

#### 205. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1114)

```diff
-         this.link(new oF.d(FF, cF, this.getTotalVertices(), new Float64Array(IF.fuF()), new Float64Array(KF.fuF())))
+         this.link(new Fs.c(ss, Ms, this.getTotalVertices(), new Float64Array(qs.mbs()), new Float64Array(Ps.mbs())))
```

#### 206. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1118-L1119` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1118-L1119) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1118-L1119)

```diff
-         const cF = new rF(FF, this.vN()),
-           IF = this.MuF(void 0, !0);
+         const Ms = new zs(ss, this.kN()),
+           qs = this.Mgs(void 0, !0);
```

#### 207. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1134-L1135)

```diff
-           const kF = FF.getIsInstanced() ? (IF instanceof Array ? 4 * IF.length : IF.byteLength) / rF : this.getTotalVertices(),
-             QF = (0, sF.o)(IF, iF, bF, oF, rF, kF, !0),
+           const ds = ss.getIsInstanced() ? (qs instanceof Array ? 4 * qs.length : qs.byteLength) / zs : this.getTotalVertices(),
+             os = (0, as.r)(qs, gs, vs, Fs, zs, ds, !0),
```

#### 208. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1144)

```diff
-           cF.setVerticesBuffer(new KF.f(this.gY(), QF, AF, YF), kF)
+           Ms.setVerticesBuffer(new Ps.i(this.hB(), os, Ys, Bs), ds)
```

#### 209. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1148-L1149)

```diff
-       static mergeMeshes(FF, cF, IF, KF, sF, AF) {
-         const bF = FF[0].vN(),
+       static mergeMeshes(ss, Ms, qs, Ps, as, Ys) {
+         const vs = ss[0].kN(),
```

#### 210. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1151)

```diff
-           GF = new rF(uF.d.RandomId(), bF, void 0, !1, oF);
+           Xs = new zs(bs.e.RandomId(), vs, void 0, !1, Fs);
```

#### 211. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1153)

```diff
-           if (!iF.e.MergeMeshes(FF, cF, IF, oF, sF, AF)) return oF.dispose(), null
+           if (!gs.e.MergeMeshes(ss, Ms, qs, Fs, as, Ys)) return Fs.dispose(), null
```

#### 212. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1170)

```diff
-         this.model && ((0, oF.q)(this.model), this.model = null)
+         this.model && ((0, Fs.p)(this.model), this.model = null)
```

#### 213. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1176)

```diff
-       const sF = (0, oF.i)(cF),
+       const as = (0, Fs.e)(Ms),
```

#### 214. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1184-L1186` → after: `L1184-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1184-L1186) · [Before (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1184-L1186)

```diff
-         zF = new bF.d;
-       zF.positions = AF, zF.normals = null !== GF && void 0 !== GF ? GF : null, zF.uvs = null !== kF && void 0 !== kF ? kF : null, zF.indices = QF;
-       const BF = new rF(uF.d.RandomId(), IF, zF, !1, KF);
+         Os = new vs.e;
+       Os.positions = Ys, Os.normals = null !== Xs && void 0 !== Xs ? Xs : null, Os.uvs = null !== ds && void 0 !== ds ? ds : null, Os.indices = os;
+       const is = new zs(bs.e.RandomId(), qs, Os, !1, Ps);
```

#### 215. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1191-L1192` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1191-L1192) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1191-L1192)

```diff
-         of sF.vertexAttributes) uF in YF && KF.setVerticesData(uF, YF[uF], !1, iF);
-       return BF.link(sF), KF
+         of as.vertexAttributes) bs in Bs && Ps.setVerticesData(bs, Bs[bs], !1, gs);
+       return is.link(as), Ps
```

#### 216. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1197)

```diff
-       const sF = new iF.e(FF, IF),
+       const as = new gs.e(ss, qs),
```

#### 217. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1204)

```diff
-       return Object.assign(new bF.d, {
+       return Object.assign(new vs.e, {
```

#### 218. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1209)

```diff
-       }).applyToMesh(sF, KF), sF
+       }).applyToMesh(as, Ps), as
```

#### 219. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1212) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1212)

```diff
-   41739: (FF, cF, IF) => {
+   41813: (ss, Ms, qs) => {
```

#### 220. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1215-L1217` → after: `L1215-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1215-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1215-L1217) · [Before (L1215-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1215-L1217)

```diff
-       f: () => uF,
-       h: () => AF,
-       j: () => sF,
+       e: () => bs,
+       g: () => Ys,
+       k: () => as,
```

#### 221. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1219-L1221` → after: `L1219-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1219-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1219-L1221) · [Before (L1219-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1219-L1221)

```diff
-       p: () => oF,
-       r: () => rF,
-       s: () => bF
+       o: () => Fs,
+       s: () => zs,
+       t: () => vs
```

#### 222. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1224)

```diff
-       sF = 256,
+       as = 256,
```

#### 223. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1246)

```diff
-         TB: 12 + 9 * KF,
+         WJ: 12 + 9 * Ps,
```

#### 224. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1252)

```diff
-   41737: (FF, cF, IF) => {
+   41806: (ss, Ms, qs) => {
```

#### 225. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1254-L1255` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1254-L1255) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1254-L1255)

```diff
-       e: () => BF,
-       f: () => VF
+       d: () => is,
+       h: () => Gs
```

#### 226. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1257-L1260` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1257-L1260) · [Before (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1257-L1260)

```diff
-     var KF = IF(40104),
-       sF = IF(40068),
-       AF = IF(40253),
-       uF = IF(41739);
+     var Ps = qs(40101),
+       as = qs(40063),
+       Ys = qs(40260),
+       bs = qs(41813);
```

#### 227. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1265` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1265) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1265)

```diff
-         this.records = new Float32Array(cF * uF.f), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(cF).fill(-1 / 0)
+         this.records = new Float32Array(Ms * bs.e), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Ms).fill(-1 / 0)
```

#### 228. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1286-L1287` → after: `L1286-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1286-L1287) · [Before (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1286-L1287)

```diff
-           IF = this.highWater * uF.f;
-         for (let KF = uF.h.time; KF < IF; KF += uF.f) cF[KF] -= FF;
+           qs = this.highWater * bs.e;
+         for (let Ps = bs.g.time; Ps < qs; Ps += bs.e) Ms[Ps] -= ss;
```

#### 229. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1305-L1308` → after: `L1305-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1305-L1308) · [Before (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1305-L1308)

```diff
-     var bF = IF(40175),
-       oF = IF(41742),
-       rF = IF(41749),
-       GF = IF(41758);
+     var vs = qs(40192),
+       Fs = qs(41815),
+       zs = qs(41820),
+       Xs = qs(41822);
```

#### 230. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1311)

```diff
-         this.particleEmitterType = new rF.d, this.texture = null, this.blendMode = GF.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
+         this.particleEmitterType = new zs.c, this.texture = null, this.blendMode = Xs.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1315)

```diff
-         return null !== (FF = QF(this).direction1) && void 0 !== FF ? FF : sF.vY.Zero()
+         return null !== (ss = os(this).direction1) && void 0 !== ss ? ss : as.uB.Zero()
```

#### 232. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1323)

```diff
-         return null !== (FF = QF(this).direction2) && void 0 !== FF ? FF : sF.vY.Zero()
+         return null !== (ss = os(this).direction2) && void 0 !== ss ? ss : as.uB.Zero()
```

#### 233. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1331` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1331) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1331)

```diff
-         return null !== (FF = QF(this).minEmitBox) && void 0 !== FF ? FF : sF.vY.Zero()
+         return null !== (ss = os(this).minEmitBox) && void 0 !== ss ? ss : as.uB.Zero()
```

#### 234. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1339)

```diff
-         return null !== (FF = QF(this).maxEmitBox) && void 0 !== FF ? FF : sF.vY.Zero()
+         return null !== (ss = os(this).maxEmitBox) && void 0 !== ss ? ss : as.uB.Zero()
```

#### 235. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1346-L1347` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1346-L1347) · [Before (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1346-L1347)

```diff
-         const sF = new rF.d;
-         return this.particleEmitterType = sF, sF.direction1 = FF, sF.direction2 = cF, sF.minEmitBox = IF, sF.maxEmitBox = KF, sF
+         const as = new zs.c;
+         return this.particleEmitterType = as, as.direction1 = ss, as.direction2 = Ms, as.minEmitBox = qs, as.maxEmitBox = Ps, as
```

#### 236. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1350)

```diff
-         return this.colorGradients ??= [], this.colorGradients.push(new oF.d(FF, cF, IF)), this.colorGradients.sort(YF), this
+         return this.colorGradients ??= [], this.colorGradients.push(new Fs.b(ss, Ms, qs)), this.colorGradients.sort(Bs), this
```

#### 237. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1359)

```diff
-         return this.velocityGradients ??= [], this.velocityGradients.push(new oF.j(FF, cF, IF)), this.velocityGradients.sort(YF), this
+         return this.velocityGradients ??= [], this.velocityGradients.push(new Fs.h(ss, Ms, qs)), this.velocityGradients.sort(Bs), this
```

#### 238. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1365) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1365)

```diff
-         return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new oF.j(FF, cF, IF)), this.colorRemapGradients.sort(YF), this
+         return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Fs.h(ss, Ms, qs)), this.colorRemapGradients.sort(Bs), this
```

#### 239. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1371)

```diff
-         return this.rampGradients ??= [], this.rampGradients.push(new oF.g(FF, cF)), this.rampGradients.sort(YF), this
+         return this.rampGradients ??= [], this.rampGradients.push(new Fs.f(ss, Ms)), this.rampGradients.sort(Bs), this
```

#### 240. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1395-L1397` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1395-L1397) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1395-L1397)

```diff
-         super(), this.name = FF, this.host = IF, this.onDispose = JF, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = sF.vY.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 … [truncated]
-           position: new sF.vY,
-           direction: new sF.vY
+         super(), this.name = ss, this.host = qs, this.onDispose = Ds, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = as.uB.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 … [truncated]
+           position: new as.uB,
+           direction: new as.uB
```

#### 241. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1405) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1405)

```diff
-         null === (cF = this.emitterDisposed) || void 0 === cF || cF.remove(), this.emitterDisposed = null, this.emitterValue = FF, FF && tF(FF) && (this.emitterDisposed = FF.Iw.add((() => {
+         null === (Ms = this.emitterDisposed) || void 0 === Ms || Ms.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && Zs(ss) && (this.emitterDisposed = ss.lN.add((() => {
```

#### 242. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1425)

```diff
-         return !this.lY && null !== this.emitterValue && this.host.canDraw(this)
+         return !this.kB && null !== this.emitterValue && this.host.canDraw(this)
```

#### 243. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1430` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1430) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1430)

```diff
-         this.lY || (this.lY = !0, null === (FF = this.emitterDisposed) || void 0 === FF || FF.remove(), this.emitterDisposed = null, cF && ((0, AF.F)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
+         this.kB || (this.kB = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, Ms && ((0, Ys.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
```

#### 244. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1450)

```diff
-         this.started && this.stopped && !this.lY && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
+         this.started && this.stopped && !this.kB && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
```

#### 245. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1454)

```diff
-         return this.started = !1, null === (FF = this.onAnimationEnd) || void 0 === FF || FF.call(this), !!this.lY || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
+         return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.kB || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
```

#### 246. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1465)

```diff
-       EIF(FF, cF) {
+       oPs(ss, Ms) {
```

#### 247. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1471` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1471) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1471)

```diff
-           iF = tF(AF) ? AF.getWorldMatrix() : sF.Matrix.TranslationToRef(AF.x, AF.y, AF.z, this.emitterMatrix);
+           gs = Zs(Ys) ? Ys.getWorldMatrix() : as.Matrix.TranslationToRef(Ys.x, Ys.y, Ys.z, this.emitterMatrix);
```

#### 248. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1481-L1482` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1481-L1482) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1481-L1482)

```diff
-         } = GF, zF = uF.h, BF = null === (cF = this.getColorGradients()) || void 0 === cF ? void 0 : cF[0], JF = BF ? BF.color1 : this.color1, SF = BF ? null !== (IF = BF.color2) && void 0 !== IF ? IF : BF.color1 : this.color2;
-         for (let sF = 0; sF < FF; sF++) {
+         } = Xs, Os = bs.g, is = null === (Ms = this.getColorGradients()) || void 0 === Ms ? void 0 : Ms[0], Ds = is ? is.color1 : this.color1, ts = is ? null !== (qs = is.color2) && void 0 !== qs ? qs : is.color1 : this.color2;
+         for (let as = 0; as < ss; as++) {
```

#### 249. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1489-L1490` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1489-L1490) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1489-L1490)

```diff
-           kF && 0 === sF && (this.anchor[0] = bF.x, this.anchor[1] = bF.y, this.anchor[2] = bF.z);
-           const BF = FF * uF.f;
+           ds && 0 === as && (this.anchor[0] = vs.x, this.anchor[1] = vs.y, this.anchor[2] = vs.z);
+           const is = ss * bs.e;
```

#### 250. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1506-L1507` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1506-L1507) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1506-L1507)

```diff
-       for (const sF of FF) sF.isReady() || (KF++, IF.length < SF && IF.push(`${cF} particle system ${sF.name}`));
-       return KF > IF.length && IF.push(`${KF-IF.length} more ${cF} particle systems`), IF
+       for (const as of ss) as.isReady() || (Ps++, qs.length < ts && qs.push(`${Ms} particle system ${as.name}`));
+       return Ps > qs.length && qs.push(`${Ps-qs.length} more ${Ms} particle systems`), qs
```

#### 251. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1514` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1514) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1514)

```diff
-   56438: (FF, cF, IF) => {
+   56519: (ss, Ms, qs) => {
```

#### 252. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1516-L1517` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1516-L1517) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1516-L1517)

```diff
-       e: () => BF,
-       g: () => iF,
+       b: () => is,
+       f: () => gs,
```

#### 253. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1521-L1523` → after: `L1521-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1521-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1521-L1523) · [Before (L1521-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1521-L1523)

```diff
-     var KF = IF(40175),
-       sF = IF(41742),
-       AF = IF(41739);
+     var Ps = qs(40192),
+       as = qs(41815),
+       Ys = qs(41813);
```

#### 254. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1526-L1527` → after: `L1526-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1526-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1526-L1527) · [Before (L1526-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1526-L1527)

```diff
-       const sF = AF.s;
-       cF.fill(0), FF.gravity.toArray(cF, sF.gravity), FF.colorDead.toArray(cF, sF.colorDead), IF[sF.ramp] = FF.useRampGradients ? 1 : 0;
+       const as = Ys.t;
+       Ms.fill(0), ss.gravity.toArray(Ms, as.gravity), ss.colorDead.toArray(Ms, as.colorDead), qs[as.ramp] = ss.useRampGradients ? 1 : 0;
```

#### 255. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1530)

```diff
-       IF[sF.colorCount] = iF;
+       qs[as.colorCount] = gs;
```

#### 256. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1534) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1534)

```diff
-         cF[sF.colorPositions + AF] = FF.gradient, FF.color1.toArray(cF, sF.color1 + 4 * AF), (null !== (bF = FF.color2) && void 0 !== bF ? bF : FF.color1).toArray(cF, sF.color2 + 4 * AF)
+         Ms[as.colorPositions + Ys] = ss.gradient, ss.color1.toArray(Ms, as.color1 + 4 * Ys), (null !== (vs = ss.color2) && void 0 !== vs ? vs : ss.color1).toArray(Ms, as.color2 + 4 * Ys)
```

#### 257. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1537-L1539` → after: `L1537-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1537-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1537-L1539) · [Before (L1537-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1537-L1539)

```diff
-         rF = kF(FF, oF, "TB", KF);
-       IF[sF.velocityCount] = rF;
-       for (let AF = 0; AF < rF; AF++) SF(cF, sF.TB + 4 * AF, oF[QF(oF, AF)]);
+         zs = ds(ss, Fs, "WJ", Ps);
+       qs[as.velocityCount] = zs;
+       for (let Ys = 0; Ys < zs; Ys++) ts(Ms, as.WJ + 4 * Ys, Fs[os(Fs, Ys)]);
```

#### 258. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1542-L1543` → after: `L1542-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1542-L1543) · [Before (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1542-L1543)

```diff
-       IF[sF.remapCount] = YF;
-       for (let AF = 0; AF < YF; AF++) SF(cF, sF.remap + 4 * AF, GF[QF(GF, AF)])
+       qs[as.remapCount] = Bs;
+       for (let Ys = 0; Ys < Bs; Ys++) ts(Ms, as.remap + 4 * Ys, Xs[os(Xs, Ys)])
```

#### 259. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1549)

```diff
-         texels: new Uint8Array(4 * AF.j)
+         texels: new Uint8Array(4 * Ys.k)
```

#### 260. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1556)

```diff
-         for (let IF = 0; IF < AF.j; IF++) sF.m.GetCurrentGradient(IF / AF.j, FF, ((FF, cF, IF) => {
+         for (let qs = 0; qs < Ys.k; qs++) as.k.GetCurrentGradient(qs / Ys.k, ss, ((ss, Ms, qs) => {
```

#### 261. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1573)

```diff
-       return cF ? cF.length > AF.c ? (KF(`particleStops:${IF}`, `GPU particles use the first 2 and last ${AF.c-2} of more than ${AF.c} ${IF} gradient stops (${FF.name})`), AF.c) : cF.length : 0
+       return Ms ? Ms.length > Ys.c ? (Ps(`particleStops:${qs}`, `GPU particles use the first 2 and last ${Ys.c-2} of more than ${Ys.c} ${qs} gradient stops (${ss.name})`), Ys.c) : Ms.length : 0
```

#### 262. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1577` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1577) · [Before (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1577)

```diff
-       return cF < 2 || FF.length <= AF.c ? cF : FF.length - AF.c + cF
+       return Ms < 2 || ss.length <= Ys.c ? Ms : ss.length - Ys.c + Ms
```

#### 263. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1579)

```diff
-     const YF = new Float32Array(AF.p),
+     const Bs = new Float32Array(Ys.o),
```

#### 264. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1595)

```diff
-       FF[cF] = IF.gradient, FF[cF + 1] = IF.factor1, FF[cF + 2] = null !== (KF = IF.factor2) && void 0 !== KF ? KF : IF.factor1
+       ss[Ms] = qs.gradient, ss[Ms + 1] = qs.factor1, ss[Ms + 2] = null !== (Ps = qs.factor2) && void 0 !== Ps ? Ps : qs.factor1
```

#### 265. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1598) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1598)

```diff
-   44522: (FF, cF, IF) => {
+   44635: (ss, Ms, qs) => {
```

#### 266. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1601-L1602` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1601-L1602) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1601-L1602)

```diff
-         sF = FF[0].layers,
-         AF = sF * (FF.length - 1) + FF[FF.length - 1].layers,
+         as = ss[0].layers,
+         Ys = as * (ss.length - 1) + ss[ss.length - 1].layers,
```

#### 267. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1605-L1606)

```diff
-         const AF = IF + 1 < FF.length ? Math.min(cF.layers, sF) : cF.layers;
-         uF.set(new Uint8Array(cF.pixels.buffer, cF.pixels.byteOffset, AF * KF), IF * sF * KF)
+         const Ys = qs + 1 < ss.length ? Math.min(Ms.layers, as) : Ms.layers;
+         bs.set(new Uint8Array(Ms.pixels.buffer, Ms.pixels.byteOffset, Ys * Ps), qs * as * Ps)
```

#### 268. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1624` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1624) · [Before (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1624)

```diff
-       e: () => KF,
+       d: () => Ps,
```

#### 269. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1627)

```diff
-     const sF = new WeakMap;
+     const as = new WeakMap;
```

#### 270. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1631-L1633` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1631-L1633) · [Before (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1631-L1633)

```diff
-       const uF = null !== (KF = sF.get(FF)) && void 0 !== KF ? KF : new Map;
-       sF.set(FF, uF);
-       const iF = null !== (AF = uF.get(cF[0])) && void 0 !== AF ? AF : [];
+       const bs = null !== (Ps = as.get(ss)) && void 0 !== Ps ? Ps : new Map;
+       as.set(ss, bs);
+       const gs = null !== (Ys = bs.get(Ms[0])) && void 0 !== Ys ? Ys : [];
```

#### 271. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1646)

```diff
-   41758: (FF, cF, IF) => {
+   41822: (ss, Ms, qs) => {
```

#### 272. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1648-L1651` → after: `L1648-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1648-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1648-L1651) · [Before (L1648-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1648-L1651)

```diff
-       c: () => AF,
-       d: () => sF,
-       g: () => bF,
-       j: () => GF
+       e: () => Ys,
+       g: () => as,
+       i: () => vs,
+       m: () => Xs
```

#### 273. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1653-L1654` → after: `L1653-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1653-L1654) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1653-L1654)

```diff
-     var KF = IF(40173);
-     const sF = 0,
+     var Ps = qs(40185);
+     const as = 0,
```

#### 274. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1658-L1662` → after: `L1658-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1658-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1658-L1662) · [Before (L1658-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1658-L1662)

```diff
-         [sF, KF.e.ALPHA_ONEONE],
-         [1, KF.e.ALPHA_COMBINE],
-         [2, KF.e.ALPHA_ADD],
-         [AF, KF.e.ALPHA_MULTIPLY],
-         [-1, KF.e.ALPHA_SUBTRACT]
+         [as, Ps.c.ALPHA_ONEONE],
+         [1, Ps.c.ALPHA_COMBINE],
+         [2, Ps.c.ALPHA_ADD],
+         [Ys, Ps.c.ALPHA_MULTIPLY],
+         [-1, Ps.c.ALPHA_SUBTRACT]
```

#### 275. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1667)

```diff
-       return null !== (cF = iF.get(FF)) && void 0 !== cF ? cF : FF
+       return null !== (Ms = gs.get(ss)) && void 0 !== Ms ? Ms : ss
```

#### 276. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L1678)

```diff
-   56433: (FF, cF, IF) => {
+   56516: (ss, Ms, qs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockFaceTable.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/blockFaceTable.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd)

#### 1. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4)

```diff
-   67012: (FF, cF, IF) => {
+   67258: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockFaceTable.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockFaceTable.js#L7)

```diff
-       BLOCK_FACE_RUNS: () => sF,
+       BLOCK_FACE_RUNS: () => as,
```

#### 3. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockFaceTable.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockFaceTable.js#L11)

```diff
-       sF = "$########################################################%>##############################################################################################################################################################################################$################## … [truncated]
+       as = "$########################################################%>##############################################################################################################################################################################################$################## … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4)

```diff
-   39415: (FF, cF, IF) => {
+   39340: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11-L12)

```diff
-     var KF = IF(39419);
-     const sF = {
+     var Ps = qs(39348);
+     const as = {
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L35)

```diff
-         origin: sF,
+         origin: as,
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L44-L45)

```diff
-       const zF = [sF.x, sF.x + AF.x, sF.x + uF.x, sF.x + AF.x + uF.x],
-         BF = [sF.y, sF.y + AF.y, sF.y + uF.y, sF.y + AF.y + uF.y],
+       const Os = [as.x, as.x + Ys.x, as.x + bs.x, as.x + Ys.x + bs.x],
+         is = [as.y, as.y + Ys.y, as.y + bs.y, as.y + Ys.y + bs.y],
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L52-L53) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L52-L53)

```diff
-           const zF = KF + .5 - sF.x,
-             BF = RF + .5 - sF.y,
+           const Os = Ps + .5 - as.x,
+             is = Us + .5 - as.y,
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L72-L73` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73)

```diff
-     var oF = IF(39423),
-       rF = IF(36269);
+     var Fs = qs(39354),
+       zs = qs(36273);
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84)

```diff
-       return `${cF}|${IF}|${FF}`
+       return `${Ms}|${qs}|${ss}`
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L100-L101)

```diff
-       const sF = BF(FF, cF, IF);
-       return JF(GF, sF, (async () => {
+       const as = is(ss, Ms, qs);
+       return Ds(Xs, as, (async () => {
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L103)

```diff
-         return kF.set(sF, AF), AF
+         return ds.set(as, Ys), Ys
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L109-L110` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L109-L110) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L109-L110)

```diff
-         const sF = KF(FF),
-           AF = await (0, oF.c)(sF, cF, IF);
+         const as = Ps(ss),
+           Ys = await (0, Fs.b)(as, Ms, qs);
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L112-L113` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L112-L113) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L112-L113)

```diff
-         const uF = await RF(sF, cF, IF);
-         return (0, rF.v)("encodeMs", (() => uF.toDataURL()))
+         const bs = await Us(as, Ms, qs);
+         return (0, zs.u)("encodeMs", (() => bs.toDataURL()))
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L124-L129` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124-L129) · [Before (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124-L129)

```diff
-       return (0, rF.o)(!1), (0, rF.v)("rasterMs", (() => {
-         const FF = function(FF, cF, IF, sF) {
-             const AF = (0, KF.h)(IF, sF),
-               uF = AF * KF.d.across,
-               iF = AF * KF.d.down,
-               oF = AF * KF.d.up,
+       return (0, zs.q)(!1), (0, zs.u)("rasterMs", (() => {
+         const ss = function(ss, Ms, qs, as) {
+             const Ys = (0, Ps.i)(qs, as),
+               bs = Ys * Ps.e.across,
+               gs = Ys * Ps.e.down,
+               Fs = Ys * Ps.e.up,
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L137)

```diff
-               YF = (FF, IF, KF, sF, AF, uF) => ({
+               Bs = (ss, qs, Ps, as, Ys, bs) => ({
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L147-L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L147-L148)

```diff
-                 texture: sF,
-                 rect: cF.cropFaces ? AF : [0, 0, 1, 1],
+                 texture: as,
+                 rect: Ms.cropFaces ? Ys : [0, 0, 1, 1],
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L156)

```diff
-                 sF = YF(QF(KF, RF, pF), QF(tF, RF, pF), QF(KF, SF, pF), FF.left, [KF, 1 - RF, tF, 1 - SF], JF.left),
+                 as = Bs(os(Ps, Us, Qs), os(Zs, Us, Qs), os(Ps, ts, Qs), ss.left, [Ps, 1 - Us, Zs, 1 - ts], Ds.left),
```

#### 16. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L158)

```diff
-               for (const FF of [cF, sF, AF]) bF(zF, BF, IF, FF)
+               for (const ss of [Ms, as, Ys]) vs(Os, is, qs, ss)
```

#### 17. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160)

```diff
-             return (0, KF.j)(zF, IF, sF, (FF => 1 === BF[FF])), zF
+             return (0, Ps.m)(Os, qs, as, (ss => 1 === is[ss])), Os
```

#### 18. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166)

```diff
-             return "SlabBlock" === FF ? AF : "StairsBlock" === FF ? uF : sF
+             return "SlabBlock" === ss ? Ys : "StairsBlock" === ss ? bs : as
```

#### 19. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L180-L181` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L180-L181) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L180-L181)

```diff
-         const cF = await (0, oF.i)(FF);
-         return (0, rF.v)("textureMs", (() => {
+         const Ms = await (0, Fs.h)(ss);
+         return (0, zs.u)("textureMs", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197)

```diff
-   36269: (FF, cF, IF) => {
+   36273: (ss, Ms, qs) => {
```

#### 21. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L200-L201)

```diff
-       g: () => QF,
-       j: () => rF,
+       i: () => os,
+       k: () => zs,
```

#### 22. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L203)

```diff
-       o: () => bF,
+       q: () => vs,
```

#### 23. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L205)

```diff
-       v: () => iF
+       u: () => gs
```

#### 24. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L207-L208` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L207-L208) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L207-L208)

```diff
-     var KF = IF(4290),
-       sF = IF(34);
+     var Ps = qs(4321),
+       as = qs(28);
```

#### 25. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L223)

```diff
-       return (0, KF.o)("frame")
+       return (0, Ps.r)("frame")
```

#### 26. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L263)

```diff
-     sF.k.subscribe("gameJoined", (() => {
+     as.l.subscribe("gameJoined", (() => {
```

#### 27. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L270)

```diff
-   39423: (FF, cF, IF) => {
+   39354: (ss, Ms, qs) => {
```

#### 28. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L272)

```diff
-       c: () => CF,
+       b: () => Hs,
```

#### 29. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L275-L276` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L275-L276) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L275-L276)

```diff
-       i: () => tF,
-       l: () => fF
+       h: () => Zs,
+       k: () => Ws
```

#### 30. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L278-L280` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L278-L280) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L278-L280)

```diff
-     var KF = IF(934),
-       sF = IF(120);
-     const AF = new(IF(38945).b)(new URL(IF.p + IF.u(3), IF.b), {
+     var Ps = qs(964),
+       as = qs(90);
+     const Ys = new(qs(38880).c)(new URL(qs.p + qs.u(3), qs.b), {
```

#### 31. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L284-L286` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L284-L286) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L284-L286)

```diff
-     var uF = IF(1180),
-       iF = IF(2628),
-       bF = IF(36269);
+     var bs = qs(1191),
+       gs = qs(2702),
+       vs = qs(36273);
```

#### 32. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L305)

```diff
-           IF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
+           qs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
```

#### 33. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L308)

```diff
-       return (0, iF.c)(cF)
+       return (0, gs.h)(Ms)
```

#### 34. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L313)

```diff
-       YF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), YF = !0, null === (cF = GF) || void 0 === cF || cF.terminate(), GF = null, kF = null, SF.clear(), VF.clear();
+       Bs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Bs = !0, null === (Ms = Xs) || void 0 === Ms || Ms.terminate(), Xs = null, ds = null, ts.clear(), Gs.clear();
```

#### 35. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L323)

```diff
-       return (0, bF.j)(), QF ??= async function() {
+       return (0, vs.k)(), os ??= async function() {
```

#### 36. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L325)

```diff
-         if ("page" === KF.b.ios_icon_worker_v1 && (0, sF.isWebKit)()) return;
+         if ("page" === Ps.e.ios_icon_worker_v1 && (0, as.isWebKit)()) return;
```

#### 37. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L331)

```diff
-           return void RF(`did not start (${String(iF)})`)
+           return void Us(`did not start (${String(gs)})`)
```

#### 38. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L342)

```diff
-           else if ("failed" === IF.type) RF(`failed a draw (${IF.message})`);
+           else if ("failed" === qs.type) Us(`failed a draw (${qs.message})`);
```

#### 39. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L349)

```diff
-           cF.preventDefault(), RF(`stopped (${cF.message||"its script did not load or run"})`), FF()
+           Ms.preventDefault(), Us(`stopped (${Ms.message||"its script did not load or run"})`), ss()
```

#### 40. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L351-L352` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L351-L352) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L351-L352)

```diff
-         const IF = `did not start in ${rF/1e3} s`;
-         await (0, uF.i)(cF, rF, IF).catch((() => {
+         const qs = `did not start in ${zs/1e3} s`;
+         await (0, bs.l)(Ms, zs, qs).catch((() => {
```

#### 41. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L363-L364` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L363-L364) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L363-L364)

```diff
-         cF = `did not answer in ${oF/1e3} s`;
-       (0, uF.i)(FF, oF, cF).then((() => {
+         Ms = `did not answer in ${Fs/1e3} s`;
+       (0, bs.l)(ss, Fs, Ms).then((() => {
```

#### 42. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L377-L378` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L377-L378) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L377-L378)

```diff
-       let sF = cF.get(IF);
-       return void 0 === sF && (sF = KF().then((async cF => {
+       let as = Ms.get(qs);
+       return void 0 === as && (as = Ps().then((async Ms => {
```

#### 43. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L386-L391` → after: `L386-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L386-L391) · [Before (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L386-L391)

```diff
-         } catch (sF) {
-           RF(`could not take an image (${String(sF)})`)
-         }
-       })), sF.catch((() => {
-         cF.get(IF) === sF && cF.delete(IF)
-       })), cF.set(IF, sF)), sF
+         } catch (as) {
+           Us(`could not take an image (${String(as)})`)
+         }
+       })), as.catch((() => {
+         Ms.get(qs) === as && Ms.delete(qs)
+       })), Ms.set(qs, as)), as
```

#### 44. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L449)

```diff
-   39419: (FF, cF, IF) => {
+   39348: (ss, Ms, qs) => {
```

#### 45. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L451)

```diff
-       d: () => KF,
+       e: () => Ps,
```

#### 46. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L453-L455` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L453-L455) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L453-L455)

```diff
-       h: () => uF,
-       j: () => kF,
-       l: () => oF
+       i: () => bs,
+       m: () => ds,
+       o: () => Fs
```

#### 47. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L462)

```diff
-       sF = .6,
+       as = .6,
```

#### 48. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L470)

```diff
-         uF = FF * sF - cF / KF.across;
+         bs = ss * as - Ms / Ps.across;
```

#### 49. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L482)

```diff
-         vertices: sF,
+         vertices: as,
```

#### 50. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L489)

```diff
-           sF = AF.height * IF;
+           as = Ys.height * qs;
```

#### 51. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L492)

```diff
-           top: (FF - sF) / 2,
+           top: (ss - as) / 2,
```

#### 52. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L494-L497` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L494-L497) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L494-L497)

```diff
-           height: sF
-         }
-       }(IF, KF), GF = new Float32Array(sF.length);
-       for (let AF = 0; AF < sF.length; AF += 3) GF[AF] = rF.left + sF[AF] * rF.width, GF[AF + 1] = rF.top + sF[AF + 1] * rF.height, GF[AF + 2] = sF[AF + 2];
+           height: as
+         }
+       }(qs, Ps), Xs = new Float32Array(as.length);
+       for (let Ys = 0; Ys < as.length; Ys += 3) Xs[Ys] = zs.left + as[Ys] * zs.width, Xs[Ys + 1] = zs.top + as[Ys + 1] * zs.height, Xs[Ys + 2] = as[Ys + 2];
```

#### 53. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L502)

```diff
-         const [FF, KF, sF] = [bF[AF], bF[AF + 1], bF[AF + 2]], [uF, rF, kF] = [3 * FF, 3 * KF, 3 * sF], [BF, JF, SF, VF, tF, RF] = [GF[uF], GF[uF + 1], GF[rF], GF[rF + 1], GF[kF], GF[kF + 1]], pF = (SF - BF) * (RF - JF) - (tF - BF) * (VF - JF);
+         const [ss, Ps, as] = [vs[Ys], vs[Ys + 1], vs[Ys + 2]], [bs, zs, ds] = [3 * ss, 3 * Ps, 3 * as], [is, Ds, ts, Gs, Zs, Us] = [Xs[bs], Xs[bs + 1], Xs[zs], Xs[zs + 1], Xs[ds], Xs[ds + 1]], Qs = (ts - is) * (Us - Ds) - (Zs - is) * (Gs - Ds);
```

#### 54. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L505)

```diff
-           [MF, eF, DF, LF, CF, xF] = [iF[2 * FF], iF[2 * FF + 1], iF[2 * KF], iF[2 * KF + 1], iF[2 * sF], iF[2 * sF + 1]],
+           [Es, cs, Ss, ps, Hs, Ks] = [gs[2 * ss], gs[2 * ss + 1], gs[2 * Ps], gs[2 * Ps + 1], gs[2 * as], gs[2 * as + 1]],
```

#### 55. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L512)

```diff
-             const [KF, sF] = [FF + .5, AF + .5], iF = ((KF - BF) * (RF - JF) - (tF - BF) * (sF - JF)) / pF, bF = ((SF - BF) * (sF - JF) - (KF - BF) * (VF - JF)) / pF, oF = 1 - iF - bF;
+             const [Ps, as] = [ss + .5, Ys + .5], gs = ((Ps - is) * (Us - Ds) - (Zs - is) * (as - Ds)) / Qs, vs = ((ts - is) * (as - Ds) - (Ps - is) * (Gs - Ds)) / Qs, Fs = 1 - gs - vs;
```

#### 56. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L529-L531` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L529-L531) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L529-L531)

```diff
-       const sF = new Uint8Array(cF * cF);
-       for (let iF = 0; iF < cF * cF; iF++) sF[iF] = KF(iF) ? 1 : 0;
-       const AF = (FF, IF) => FF >= 0 && IF >= 0 && FF < cF && IF < cF && 0 === sF[IF * cF + FF],
+       const as = new Uint8Array(Ms * Ms);
+       for (let gs = 0; gs < Ms * Ms; gs++) as[gs] = Ps(gs) ? 1 : 0;
+       const Ys = (ss, qs) => ss >= 0 && qs >= 0 && ss < Ms && qs < Ms && 0 === as[qs * Ms + ss],
```

#### 57. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L538-L540` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L538-L540) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L538-L540)

```diff
-               for (let sF = -cF; sF <= cF; sF++) {
-                 const cF = sF * sF + KF * KF;
-                 cF > 0 && cF < (FF + 1) ** 2 && IF.push(sF, KF, cF)
+               for (let as = -Ms; as <= Ms; as++) {
+                 const Ms = as * as + Ps * Ps;
+                 Ms > 0 && Ms < (ss + 1) ** 2 && qs.push(as, Ps, Ms)
```

#### 58. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L548)

```diff
-           if (1 === sF[iF * cF + FF] && (AF(FF - 1, iF) || AF(FF + 1, iF) || AF(FF, iF - 1) || AF(FF, iF + 1)))
+           if (1 === as[gs * Ms + ss] && (Ys(ss - 1, gs) || Ys(ss + 1, gs) || Ys(ss, gs - 1) || Ys(ss, gs + 1)))
```

#### 59. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L551-L553` → after: `L551-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L551-L553) · [Before (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L551-L553)

```diff
-                 sF = iF + bF[IF + 1];
-               if (KF >= 0 && sF >= 0 && KF < cF && sF < cF) {
-                 const FF = sF * cF + KF;
+                 as = gs + vs[qs + 1];
+               if (Ps >= 0 && as >= 0 && Ps < Ms && as < Ms) {
+                 const ss = as * Ms + Ps;
```

#### 60. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L558)

```diff
-       for (let oF = 0; oF < cF * cF; oF++) 1 !== sF[oF] && uF[oF] !== 1 / 0 && (FF.set(iF, 4 * oF), FF[4 * oF + 3] = Math.round(255 * Math.min(1, IF + 1 - Math.sqrt(uF[oF]))))
+       for (let Fs = 0; Fs < Ms * Ms; Fs++) 1 !== as[Fs] && bs[Fs] !== 1 / 0 && (ss.set(gs, 4 * Fs), ss[4 * Fs + 3] = Math.round(255 * Math.min(1, qs + 1 - Math.sqrt(bs[Fs]))))
```

#### 61. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L561)

```diff
-   38945: (FF, cF, IF) => {
+   38880: (ss, Ms, qs) => {
```

#### 62. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L563)

```diff
-       b: () => sF
+       c: () => as
```

#### 63. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L573)

```diff
-     class sF {
+     class as {
```

#### 64. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L601)

```diff
-           if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
+           if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
```

#### 65. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L609)

```diff
-         const sF = () => {
+         const as = () => {
```

#### 66. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L619)

```diff
-         }), sF();
+         }), as();
```

#### 67. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L633)

```diff
-             sF()
+             as()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconWorker.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/blockIconWorker.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L10-L12)

```diff
-       }, __webpack_require__.e = function(sF) {
-         return cF(sF).catch((function(cF) {
-           var AF = KF.hasOwnProperty(sF) ? KF[sF] : 4;
+       }, __webpack_require__.e = function(as) {
+         return Ms(as).catch((function(Ms) {
+           var Ys = Ps.hasOwnProperty(as) ? Ps[as] : 4;
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L14-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L14-L16)

```diff
-             var uF = FF(sF);
-             if (cF.message = "Loading chunk " + sF + " failed after 4 retries.\n(" + uF + ")", cF.request = uF, IF[sF] = "cache-bust=" + Date.now(), setTimeout((function() {
-                 delete KF[sF]
+             var bs = ss(as);
+             if (Ms.message = "Loading chunk " + as + " failed after 4 retries.\n(" + bs + ")", Ms.request = bs, qs[as] = "cache-bust=" + Date.now(), setTimeout((function() {
+                 delete Ps[as]
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L18)

```diff
-               var iF = __webpack_require__.miniCssF(sF);
+               var gs = __webpack_require__.miniCssF(as);
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L21)

```diff
-               return __webpack_require__.f.j(sF, bF), Promise.all(bF)
+               return __webpack_require__.f.j(as, vs), Promise.all(vs)
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L29)

```diff
-               IF[sF] = cF, KF[sF] = AF - 1, FF(__webpack_require__.e(sF))
+               qs[as] = Ms, Ps[as] = Ys - 1, ss(__webpack_require__.e(as))
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L42)

```diff
-     sF = 2 * cF + IF;
+     as = 2 * Ms + qs;
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L47)

```diff
-     return Math.max(0, Math.min(AF, (cF - 2 * KF) / sF))
+     return Math.max(0, Math.min(Ys, (Ms - 2 * Ps) / as))
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L65)

```diff
-         iF = sF * IF;
+         gs = as * qs;
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L78)

```diff
-       const [FF, sF, AF] = [oF[KF], oF[KF + 1], oF[KF + 2]], [uF, iF, GF] = [3 * FF, 3 * sF, 3 * AF], [kF, JF, SF, VF, tF, RF] = [QF[uF], QF[uF + 1], QF[iF], QF[iF + 1], QF[GF], QF[GF + 1]], pF = (SF - kF) * (RF - JF) - (tF - kF) * (VF - JF);
+       const [ss, as, Ys] = [Fs[Ps], Fs[Ps + 1], Fs[Ps + 2]], [bs, gs, Xs] = [3 * ss, 3 * as, 3 * Ys], [ds, Ds, ts, Gs, Zs, Us] = [os[bs], os[bs + 1], os[gs], os[gs + 1], os[Xs], os[Xs + 1]], Qs = (ts - ds) * (Us - Ds) - (Zs - ds) * (Gs - Ds);
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L81)

```diff
-         [MF, eF, DF, LF, CF, xF] = [bF[2 * FF], bF[2 * FF + 1], bF[2 * sF], bF[2 * sF + 1], bF[2 * AF], bF[2 * AF + 1]],
+         [Es, cs, Ss, ps, Hs, Ks] = [vs[2 * ss], vs[2 * ss + 1], vs[2 * as], vs[2 * as + 1], vs[2 * Ys], vs[2 * Ys + 1]],
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L88)

```diff
-           const [sF, AF] = [FF + .5, KF + .5], bF = ((sF - kF) * (RF - JF) - (tF - kF) * (AF - JF)) / pF, oF = ((SF - kF) * (AF - JF) - (sF - kF) * (VF - JF)) / pF, rF = 1 - bF - oF;
+           const [as, Ys] = [ss + .5, Ps + .5], vs = ((as - ds) * (Us - Ds) - (Zs - ds) * (Ys - Ds)) / Qs, Fs = ((ts - ds) * (Ys - Ds) - (as - ds) * (Gs - Ds)) / Qs, zs = 1 - vs - Fs;
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L105-L107` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L105-L107) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L105-L107)

```diff
-     const sF = new Uint8Array(cF * cF);
-     for (let uF = 0; uF < cF * cF; uF++) sF[uF] = KF(uF) ? 1 : 0;
-     const AF = (FF, IF) => FF >= 0 && IF >= 0 && FF < cF && IF < cF && 0 === sF[IF * cF + FF],
+     const as = new Uint8Array(Ms * Ms);
+     for (let bs = 0; bs < Ms * Ms; bs++) as[bs] = Ps(bs) ? 1 : 0;
+     const Ys = (ss, qs) => ss >= 0 && qs >= 0 && ss < Ms && qs < Ms && 0 === as[qs * Ms + ss],
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L114-L116` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L114-L116) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L114-L116)

```diff
-             for (let sF = -cF; sF <= cF; sF++) {
-               const cF = sF * sF + KF * KF;
-               cF > 0 && cF < (FF + 1) ** 2 && IF.push(sF, KF, cF)
+             for (let as = -Ms; as <= Ms; as++) {
+               const Ms = as * as + Ps * Ps;
+               Ms > 0 && Ms < (ss + 1) ** 2 && qs.push(as, Ps, Ms)
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L124)

```diff
-         if (1 === sF[uF * cF + FF] && (AF(FF - 1, uF) || AF(FF + 1, uF) || AF(FF, uF - 1) || AF(FF, uF + 1)))
+         if (1 === as[bs * Ms + ss] && (Ys(ss - 1, bs) || Ys(ss + 1, bs) || Ys(ss, bs - 1) || Ys(ss, bs + 1)))
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L127-L129` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L127-L129) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L127-L129)

```diff
-               sF = uF + bF[IF + 1];
-             if (KF >= 0 && sF >= 0 && KF < cF && sF < cF) {
-               const FF = sF * cF + KF;
+               as = bs + vs[qs + 1];
+             if (Ps >= 0 && as >= 0 && Ps < Ms && as < Ms) {
+               const ss = as * Ms + Ps;
```

#### 16. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L134)

```diff
-     for (let oF = 0; oF < cF * cF; oF++) 1 !== sF[oF] && iF[oF] !== 1 / 0 && (FF.set(uF, 4 * oF), FF[4 * oF + 3] = Math.round(255 * Math.min(1, IF + 1 - Math.sqrt(iF[oF]))))
+     for (let Fs = 0; Fs < Ms * Ms; Fs++) 1 !== as[Fs] && gs[Fs] !== 1 / 0 && (ss.set(bs, 4 * Fs), ss[4 * Fs + 3] = Math.round(255 * Math.min(1, qs + 1 - Math.sqrt(gs[Fs]))))
```

#### 17. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L159)

```diff
-       origin: sF,
+       origin: as,
```

#### 18. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L168-L169)

```diff
-     const YF = [sF.x, sF.x + AF.x, sF.x + uF.x, sF.x + AF.x + uF.x],
-       BF = [sF.y, sF.y + AF.y, sF.y + uF.y, sF.y + AF.y + uF.y],
+     const Bs = [as.x, as.x + Ys.x, as.x + bs.x, as.x + Ys.x + bs.x],
+       is = [as.y, as.y + Ys.y, as.y + bs.y, as.y + Ys.y + bs.y],
```

#### 19. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L176-L177` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L176-L177) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L176-L177)

```diff
-         const YF = KF + .5 - sF.x,
-           BF = RF + .5 - sF.y,
+         const Bs = Ps + .5 - as.x,
+           is = Us + .5 - as.y,
```

#### 20. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199)

```diff
-     if (void 0 === KF) throw new Error(`no ${IF} was sent for ${cF.slice(0,100)}`);
+     if (void 0 === Ps) throw new Error(`no ${qs} was sent for ${Ms.slice(0,100)}`);
```

#### 21. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L218)

```diff
-         const sF = await IF.convertToBlob();
+         const as = await qs.convertToBlob();
```

#### 22. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L225-L226` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225-L226) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225-L226)

```diff
-             cF(null !== (FF = IF.error) && void 0 !== FF ? FF : new Error("the icon did not encode"))
-           }, IF.readAsDataURL(sF)
+             Ms(null !== (ss = qs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
+           }, qs.readAsDataURL(as)
```

#### 23. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L231)

```diff
-   void 0 !== VF && globalThis instanceof VF && function(KF, sF) {
+   void 0 !== Gs && globalThis instanceof Gs && function(Ps, as) {
```

#### 24. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L240)

```diff
-               url: await sF.encode(IF(), cF)
+               url: await as.encode(qs(), Ms)
```

#### 25. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L254)

```diff
-       if ("texture" === zF.type) uF.set(zF.url, sF.pixelsOf(zF.bitmap));
+       if ("texture" === Os.type) bs.set(Os.url, as.pixelsOf(Os.bitmap));
```

#### 26. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L257)

```diff
-         texture: sF.pixelsOf(zF.bitmap)
+         texture: as.pixelsOf(Os.bitmap)
```

#### 27. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L262)

```diff
-           top: sF,
+           top: as,
```

#### 28. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L269)

```diff
-         rF(KF, VF, (() => function(KF, sF, uF, bF) {
+         zs(Ps, Gs, (() => function(Ps, as, bs, vs) {
```

#### 29. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L274)

```diff
-             YF = Math.max(...sF.boxes.map((FF => FF[4]))),
+             Bs = Math.max(...as.boxes.map((ss => ss[4]))),
```

#### 30. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292)

```diff
-               rect: sF.cropFaces ? AF : [0, 0, 1, 1],
+               rect: as.cropFaces ? Ys : [0, 0, 1, 1],
```

#### 31. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L298-L299) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L298-L299)

```diff
-           for (const [FF, cF, IF, AF, iF, GF] of sF.boxes) {
-             const sF = VF(SF(AF, iF, GF), SF(AF, iF, IF), SF(AF, cF, GF), KF.right, [1 - GF, 1 - iF, 1 - IF, 1 - cF], pF.right),
+           for (const [ss, Ms, qs, Ys, gs, Xs] of as.boxes) {
+             const as = Gs(ts(Ys, gs, Xs), ts(Ys, gs, qs), ts(Ys, Ms, Xs), Ps.right, [1 - Xs, 1 - gs, 1 - qs, 1 - Ms], Qs.right),
```

#### 32. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L302)

```diff
-             for (const FF of [sF, bF, oF]) BF(tF, RF, uF, FF)
+             for (const ss of [as, vs, Fs]) is(Zs, Us, bs, ss)
```

#### 33. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L306)

```diff
-           top: JF(uF, sF, "texture"),
+           top: Ds(bs, as, "texture"),
```

#### 34. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310)

```diff
-           return "SlabBlock" === FF ? QF : "StairsBlock" === FF ? YF : kF
+           return "SlabBlock" === ss ? os : "StairsBlock" === ss ? Bs : ds
```

#### 35. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L322)

```diff
-             texture: sF
+             texture: as
```

#### 36. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockIconWorker.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockIconWorker.js#L324)

```diff
-           return bF(FF, sF, IF, KF)
+           return vs(ss, as, qs, Ps)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockModelIcons.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/blockModelIcons.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035)

#### 1. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4)

```diff
-   39437: (FF, cF, IF) => {
+   39367: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L6-L307` → after: `L6-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307) · [Before (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307)

```diff
-       "./67 Statue.json": [54150, 342],
-       "./A Doe Through The Green.json": [54154, 343],
-       "./Artisan Bench.json": [54157, 344],
-       "./Aspen Door.json": [54162, 345],
-       "./Aspen Item Pedestal.json": [54168, 346],
-       "./Aspen Ladder.json": [54171, 347],
-       "./Aspen Trapdoor.json": [54178, 348],
-       "./Auto Miner.json": [54187, 349],
-       "./Bebek Bebek Bebek Statue.json": [54191, 350],
-       "./Bin.json": [54195, 351],
-       "./Black Banner.json": [54200, 352],
-       "./Black Bed.json": [54203, 353],
-       "./Black Carpet.json": [54208, 354],
-       "./Black Directional Arrow.json": [54213, 355],
-       "./Black Strongbed.json": [54215, 356],
-       "./Black Torch.json": [54220, 357],
- ... (286 more removed lines; see GitHub link above)
+       "./67 Statue.json": [54329, 342],
+       "./A Doe Through The Green.json": [54331, 343],
+       "./Artisan Bench.json": [54338, 344],
+       "./Aspen Door.json": [54347, 345],
+       "./Aspen Item Pedestal.json": [54353, 346],
+       "./Aspen Ladder.json": [54360, 347],
+       "./Aspen Trapdoor.json": [54366, 348],
+       "./Auto Miner.json": [54374, 349],
+       "./Bebek Bebek Bebek Statue.json": [54382, 350],
+       "./Bin.json": [54386, 351],
+       "./Black Banner.json": [54388, 352],
+       "./Black Bed.json": [54397, 353],
+       "./Black Carpet.json": [54402, 354],
+       "./Black Directional Arrow.json": [54404, 355],
+       "./Black Strongbed.json": [54409, 356],
+       "./Black Torch.json": [54418, 357],
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L310)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 4. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L316-L317` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L316-L317) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L316-L317)

```diff
-         sF = cF[0];
-       return IF.e(cF[1]).then((() => IF(sF)))
+         as = Ms[0];
+       return qs.e(Ms[1]).then((() => qs(as)))
```

#### 5. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319)

```diff
-     sF.keys = () => Object.keys(KF), sF.id = 39437, FF.exports = sF
+     as.keys = () => Object.keys(Ps), as.id = 39367, ss.exports = as
```

#### 6. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321)

```diff
-   36269: (FF, cF, IF) => {
+   36273: (ss, Ms, qs) => {
```

#### 7. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L324-L325)

```diff
-       g: () => QF,
-       j: () => rF,
+       i: () => os,
+       k: () => zs,
```

#### 8. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L327)

```diff
-       o: () => bF,
+       q: () => vs,
```

#### 9. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L329)

```diff
-       v: () => iF
+       u: () => gs
```

#### 10. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L331-L332) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L331-L332)

```diff
-     var KF = IF(4290),
-       sF = IF(34);
+     var Ps = qs(4321),
+       as = qs(28);
```

#### 11. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L347)

```diff
-       return (0, KF.o)("frame")
+       return (0, Ps.r)("frame")
```

#### 12. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387)

```diff
-     sF.k.subscribe("gameJoined", (() => {
+     as.l.subscribe("gameJoined", (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L394)

```diff
-   39423: (FF, cF, IF) => {
+   39354: (ss, Ms, qs) => {
```

#### 14. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L396)

```diff
-       c: () => CF,
+       b: () => Hs,
```

#### 15. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L399-L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L399-L400) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L399-L400)

```diff
-       i: () => tF,
-       l: () => fF
+       h: () => Zs,
+       k: () => Ws
```

#### 16. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L402-L404` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L402-L404) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L402-L404)

```diff
-     var KF = IF(934),
-       sF = IF(120);
-     const AF = new(IF(38945).b)(new URL(IF.p + IF.u(3), IF.b), {
+     var Ps = qs(964),
+       as = qs(90);
+     const Ys = new(qs(38880).c)(new URL(qs.p + qs.u(3), qs.b), {
```

#### 17. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L408-L410` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L408-L410) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L408-L410)

```diff
-     var uF = IF(1180),
-       iF = IF(2628),
-       bF = IF(36269);
+     var bs = qs(1191),
+       gs = qs(2702),
+       vs = qs(36273);
```

#### 18. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L429)

```diff
-           IF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
+           qs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
```

#### 19. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L432)

```diff
-       return (0, iF.c)(cF)
+       return (0, gs.h)(Ms)
```

#### 20. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L437)

```diff
-       YF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), YF = !0, null === (cF = GF) || void 0 === cF || cF.terminate(), GF = null, kF = null, SF.clear(), VF.clear();
+       Bs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Bs = !0, null === (Ms = Xs) || void 0 === Ms || Ms.terminate(), Xs = null, ds = null, ts.clear(), Gs.clear();
```

#### 21. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L447)

```diff
-       return (0, bF.j)(), QF ??= async function() {
+       return (0, vs.k)(), os ??= async function() {
```

#### 22. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L449)

```diff
-         if ("page" === KF.b.ios_icon_worker_v1 && (0, sF.isWebKit)()) return;
+         if ("page" === Ps.e.ios_icon_worker_v1 && (0, as.isWebKit)()) return;
```

#### 23. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L455)

```diff
-           return void RF(`did not start (${String(iF)})`)
+           return void Us(`did not start (${String(gs)})`)
```

#### 24. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L466)

```diff
-           else if ("failed" === IF.type) RF(`failed a draw (${IF.message})`);
+           else if ("failed" === qs.type) Us(`failed a draw (${qs.message})`);
```

#### 25. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L473)

```diff
-           cF.preventDefault(), RF(`stopped (${cF.message||"its script did not load or run"})`), FF()
+           Ms.preventDefault(), Us(`stopped (${Ms.message||"its script did not load or run"})`), ss()
```

#### 26. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L475-L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L475-L476) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L475-L476)

```diff
-         const IF = `did not start in ${rF/1e3} s`;
-         await (0, uF.i)(cF, rF, IF).catch((() => {
+         const qs = `did not start in ${zs/1e3} s`;
+         await (0, bs.l)(Ms, zs, qs).catch((() => {
```

#### 27. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L487-L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L487-L488) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L487-L488)

```diff
-         cF = `did not answer in ${oF/1e3} s`;
-       (0, uF.i)(FF, oF, cF).then((() => {
+         Ms = `did not answer in ${Fs/1e3} s`;
+       (0, bs.l)(ss, Fs, Ms).then((() => {
```

#### 28. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L501-L502` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L501-L502) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L501-L502)

```diff
-       let sF = cF.get(IF);
-       return void 0 === sF && (sF = KF().then((async cF => {
+       let as = Ms.get(qs);
+       return void 0 === as && (as = Ps().then((async Ms => {
```

#### 29. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L510-L511)

```diff
-         } catch (sF) {
-           RF(`could not take an image (${String(sF)})`)
+         } catch (as) {
+           Us(`could not take an image (${String(as)})`)
```

#### 30. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L513-L515` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L513-L515) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L513-L515)

```diff
-       })), sF.catch((() => {
-         cF.get(IF) === sF && cF.delete(IF)
-       })), cF.set(IF, sF)), sF
+       })), as.catch((() => {
+         Ms.get(qs) === as && Ms.delete(qs)
+       })), Ms.set(qs, as)), as
```

#### 31. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L573)

```diff
-   39429: (FF, cF, IF) => {
+   39359: (ss, Ms, qs) => {
```

#### 32. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L580-L582` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L580-L582) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L580-L582)

```diff
-     var KF = IF(39423),
-       sF = IF(36269),
-       AF = IF(39419);
+     var Ps = qs(39354),
+       as = qs(36273),
+       Ys = qs(39348);
```

#### 33. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L584)

```diff
-       iF = IF(39437),
+       gs = qs(39367),
```

#### 34. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L596)

```diff
-       return null !== (cF = uF[FF]) && void 0 !== cF ? cF : [FF]
+       return null !== (Ms = bs[ss]) && void 0 !== Ms ? Ms : [ss]
```

#### 35. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L611)

```diff
-           return cF.src = FF.texture, await cF.decode(), (0, sF.v)("modelMs", (() => {
+           return Ms.src = ss.texture, await Ms.decode(), (0, as.u)("modelMs", (() => {
```

#### 36. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L630)

```diff
-       return (0, sF.o)(!0), (0, sF.v)("modelMs", (() => {
+       return (0, as.q)(!0), (0, as.u)("modelMs", (() => {
```

#### 37. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L634)

```diff
-         }).putImageData(new ImageData((0, AF.l)(KF, uF, cF, IF), cF, cF), 0, 0), FF.toDataURL()
+         }).putImageData(new ImageData((0, Ys.o)(Ps, bs, Ms, qs), Ms, Ms), 0, 0), ss.toDataURL()
```

#### 38. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L639-L641` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L639-L641) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L639-L641)

```diff
-       const sF = `${cF}|${IF}|${FF}`;
-       let AF = rF.get(sF);
-       return AF || (AF = (0, KF.d)(FF, (() => YF(FF)), cF, IF).then((KF => null !== KF && void 0 !== KF ? KF : zF(FF, cF, IF))), AF.then((IF => {
+       const as = `${Ms}|${qs}|${ss}`;
+       let Ys = zs.get(as);
+       return Ys || (Ys = (0, Ps.d)(ss, (() => Bs(ss)), Ms, qs).then((Ps => null !== Ps && void 0 !== Ps ? Ps : Os(ss, Ms, qs))), Ys.then((qs => {
```

#### 39. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L648-L649` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L648-L649) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L648-L649)

```diff
-         rF.delete(sF)
-       })), rF.set(sF, AF)), AF
+         zs.delete(as)
+       })), zs.set(as, Ys)), Ys
```

#### 40. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L654)

```diff
-       return null !== (cF = null === (IF = GF.get(FF)) || void 0 === IF ? void 0 : IF.url) && void 0 !== cF ? cF : null
+       return null !== (Ms = null === (qs = Xs.get(ss)) || void 0 === qs ? void 0 : qs.url) && void 0 !== Ms ? Ms : null
```

#### 41. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L657)

```diff
-   39419: (FF, cF, IF) => {
+   39348: (ss, Ms, qs) => {
```

#### 42. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L659)

```diff
-       d: () => KF,
+       e: () => Ps,
```

#### 43. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L661-L663` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L661-L663) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L661-L663)

```diff
-       h: () => uF,
-       j: () => kF,
-       l: () => oF
+       i: () => bs,
+       m: () => ds,
+       o: () => Fs
```

#### 44. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L670)

```diff
-       sF = .6,
+       as = .6,
```

#### 45. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L678)

```diff
-         uF = FF * sF - cF / KF.across;
+         bs = ss * as - Ms / Ps.across;
```

#### 46. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L690)

```diff
-         vertices: sF,
+         vertices: as,
```

#### 47. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L697) · [Before (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L697)

```diff
-           sF = AF.height * IF;
+           as = Ys.height * qs;
```

#### 48. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L700)

```diff
-           top: (FF - sF) / 2,
+           top: (ss - as) / 2,
```

#### 49. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L702)

```diff
-           height: sF
+           height: as
```

#### 50. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L704-L705` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L704-L705) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L704-L705)

```diff
-       }(IF, KF), GF = new Float32Array(sF.length);
-       for (let AF = 0; AF < sF.length; AF += 3) GF[AF] = rF.left + sF[AF] * rF.width, GF[AF + 1] = rF.top + sF[AF + 1] * rF.height, GF[AF + 2] = sF[AF + 2];
+       }(qs, Ps), Xs = new Float32Array(as.length);
+       for (let Ys = 0; Ys < as.length; Ys += 3) Xs[Ys] = zs.left + as[Ys] * zs.width, Xs[Ys + 1] = zs.top + as[Ys + 1] * zs.height, Xs[Ys + 2] = as[Ys + 2];
```

#### 51. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L710)

```diff
-         const [FF, KF, sF] = [bF[AF], bF[AF + 1], bF[AF + 2]], [uF, rF, kF] = [3 * FF, 3 * KF, 3 * sF], [BF, JF, SF, VF, tF, RF] = [GF[uF], GF[uF + 1], GF[rF], GF[rF + 1], GF[kF], GF[kF + 1]], pF = (SF - BF) * (RF - JF) - (tF - BF) * (VF - JF);
+         const [ss, Ps, as] = [vs[Ys], vs[Ys + 1], vs[Ys + 2]], [bs, zs, ds] = [3 * ss, 3 * Ps, 3 * as], [is, Ds, ts, Gs, Zs, Us] = [Xs[bs], Xs[bs + 1], Xs[zs], Xs[zs + 1], Xs[ds], Xs[ds + 1]], Qs = (ts - is) * (Us - Ds) - (Zs - is) * (Gs - Ds);
```

#### 52. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L713)

```diff
-           [MF, eF, DF, LF, CF, xF] = [iF[2 * FF], iF[2 * FF + 1], iF[2 * KF], iF[2 * KF + 1], iF[2 * sF], iF[2 * sF + 1]],
+           [Es, cs, Ss, ps, Hs, Ks] = [gs[2 * ss], gs[2 * ss + 1], gs[2 * Ps], gs[2 * Ps + 1], gs[2 * as], gs[2 * as + 1]],
```

#### 53. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L720)

```diff
-             const [KF, sF] = [FF + .5, AF + .5], iF = ((KF - BF) * (RF - JF) - (tF - BF) * (sF - JF)) / pF, bF = ((SF - BF) * (sF - JF) - (KF - BF) * (VF - JF)) / pF, oF = 1 - iF - bF;
+             const [Ps, as] = [ss + .5, Ys + .5], gs = ((Ps - is) * (Us - Ds) - (Zs - is) * (as - Ds)) / Qs, vs = ((ts - is) * (as - Ds) - (Ps - is) * (Gs - Ds)) / Qs, Fs = 1 - gs - vs;
```

#### 54. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L737-L739)

```diff
-       const sF = new Uint8Array(cF * cF);
-       for (let iF = 0; iF < cF * cF; iF++) sF[iF] = KF(iF) ? 1 : 0;
-       const AF = (FF, IF) => FF >= 0 && IF >= 0 && FF < cF && IF < cF && 0 === sF[IF * cF + FF],
+       const as = new Uint8Array(Ms * Ms);
+       for (let gs = 0; gs < Ms * Ms; gs++) as[gs] = Ps(gs) ? 1 : 0;
+       const Ys = (ss, qs) => ss >= 0 && qs >= 0 && ss < Ms && qs < Ms && 0 === as[qs * Ms + ss],
```

#### 55. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L746-L748` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L746-L748) · [Before (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L746-L748)

```diff
-               for (let sF = -cF; sF <= cF; sF++) {
-                 const cF = sF * sF + KF * KF;
-                 cF > 0 && cF < (FF + 1) ** 2 && IF.push(sF, KF, cF)
+               for (let as = -Ms; as <= Ms; as++) {
+                 const Ms = as * as + Ps * Ps;
+                 Ms > 0 && Ms < (ss + 1) ** 2 && qs.push(as, Ps, Ms)
```

#### 56. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L756)

```diff
-           if (1 === sF[iF * cF + FF] && (AF(FF - 1, iF) || AF(FF + 1, iF) || AF(FF, iF - 1) || AF(FF, iF + 1)))
+           if (1 === as[gs * Ms + ss] && (Ys(ss - 1, gs) || Ys(ss + 1, gs) || Ys(ss, gs - 1) || Ys(ss, gs + 1)))
```

#### 57. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L759-L761` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L759-L761) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L759-L761)

```diff
-                 sF = iF + bF[IF + 1];
-               if (KF >= 0 && sF >= 0 && KF < cF && sF < cF) {
-                 const FF = sF * cF + KF;
+                 as = gs + vs[qs + 1];
+               if (Ps >= 0 && as >= 0 && Ps < Ms && as < Ms) {
+                 const ss = as * Ms + Ps;
```

#### 58. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L766)

```diff
-       for (let oF = 0; oF < cF * cF; oF++) 1 !== sF[oF] && uF[oF] !== 1 / 0 && (FF.set(iF, 4 * oF), FF[4 * oF + 3] = Math.round(255 * Math.min(1, IF + 1 - Math.sqrt(uF[oF]))))
+       for (let Fs = 0; Fs < Ms * Ms; Fs++) 1 !== as[Fs] && bs[Fs] !== 1 / 0 && (ss.set(gs, 4 * Fs), ss[4 * Fs + 3] = Math.round(255 * Math.min(1, qs + 1 - Math.sqrt(bs[Fs]))))
```

#### 59. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L769)

```diff
-   38945: (FF, cF, IF) => {
+   38880: (ss, Ms, qs) => {
```

#### 60. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L771)

```diff
-       b: () => sF
+       c: () => as
```

#### 61. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L781)

```diff
-     class sF {
+     class as {
```

#### 62. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L809)

```diff
-           if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
+           if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
```

#### 63. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L817)

```diff
-         const sF = () => {
+         const as = () => {
```

#### 64. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L827)

```diff
-         }), sF();
+         }), as();
```

#### 65. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/blockModelIcons.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/blockModelIcons.js#L841)

```diff
-             sF()
+             as()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5)

```diff
-   45232: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/bloxd_wasm_anim_bg.2cae66284b4f98464a42.wasm"
+   45339: (ss, Ms, qs) => {
+     ss.exports = qs.p + "static/media/bloxd_wasm_anim_bg.b853271c233e7443cc61.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7)

```diff
-   45224: (FF, cF, IF) => {
+   45337: (ss, Ms, qs) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L14-L23` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L14-L23) · [Before (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L14-L23)

```diff
-     function sF(FF, cF, IF, KF, sF, AF) {
-       const uF = SF(FF, LF.mpGV),
-         iF = CF,
-         bF = SF(cF, LF.mpGV),
-         oF = CF,
-         rF = SF(IF, LF.mpGV),
-         GF = CF,
-         kF = SF(KF, LF.mpGV),
-         YF = CF,
-         zF = SF(sF, LF.mpGV),
+     function as(ss, Ms, qs, Ps, as, Ys) {
+       const bs = ts(ss, ps.Kgw7),
+         gs = Hs,
+         vs = ts(Ms, ps.Kgw7),
+         Fs = Hs,
+         zs = ts(qs, ps.Kgw7),
+         Xs = Hs,
+         ds = ts(Ps, ps.Kgw7),
+         Bs = Hs,
+         Os = ts(as, ps.Kgw7),
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28)

```diff
-         }(AF, LF.mpGV),
+         }(Ys, ps.Kgw7),
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30)

```diff
-       const pF = LF.ewmH(uF, iF, bF, oF, rF, GF, kF, YF, zF, BF, VF, RF);
+       const Qs = ps.O2uU(bs, gs, vs, Fs, zs, Xs, ds, Bs, Os, is, Gs, Us);
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33)

```diff
-       return LF.H7xD(pF[0], 1 * pF[1], 1), eF
+       return ps.IsOT(Qs[0], 1 * Qs[1], 1), cs
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L37-L44` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L37-L44) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L37-L44)

```diff
-       const IF = VF(FF, LF.mpGV, LF.ADvh),
-         KF = CF,
-         sF = LF.O9dC(IF, KF, cF);
-       if (sF[1]) throw tF(sF[0])
-     }
- 
-     function uF() {
-       LF.ihvC()
+       const qs = Gs(ss, ps.Kgw7, ps.bORm),
+         Ps = Hs,
+         as = ps.OiES(qs, Ps, Ms);
+       if (as[1]) throw Zs(as[0])
+     }
+ 
+     function bs() {
+       ps.EYSl()
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50)

```diff
-         belC: {
+         Abql: {
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52)

```diff
-           pino: function(FF, cF) {
+           Wsk4: function(ss, Ms) {
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55)

```diff
-           cAYT: function(FF, cF) {
+           lZYX: function(ss, Ms) {
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58)

```diff
-               KF = "string" === typeof IF ? IF : void 0;
-             var sF = JF(KF) ? 0 : VF(KF, LF.mpGV, LF.ADvh),
+               Ps = "string" === typeof qs ? qs : void 0;
+             var as = Ds(Ps) ? 0 : Gs(Ps, ps.Kgw7, ps.bORm),
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L60)

```diff
-             rF().setInt32(FF + 4, AF, !0), rF().setInt32(FF + 0, sF, !0)
+             zs().setInt32(ss + 4, Ys, !0), zs().setInt32(ss + 0, as, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62)

```diff
-           XIY1: function(FF, cF) {
+           ss4m: function(ss, Ms) {
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65)

```diff
-           Mssb: function(FF, cF) {
+           WO6a: function(ss, Ms) {
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68)

```diff
-           LQ7f: function(FF) {
+           UrSw: function(ss) {
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82)

```diff
-       CbF: () => sF,
-       BG: () => AF,
+       XFs: () => as,
+       EX: () => Ys,
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85)

```diff
-       wG: () => uF
+       cX: () => bs
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L122)

```diff
-       for (let sF = 0; sF < FF.length; sF++) KF.setUint32(IF + 4 * sF, bF(FF[sF]), !0);
+       for (let as = 0; as < ss.length; as++) Ps.setUint32(qs + 4 * as, vs(ss[as]), !0);
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L133)

```diff
-         sF = cF(KF, 1) >>> 0;
+         as = Ms(Ps, 1) >>> 0;
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L139)

```diff
-         AF[sF + uF] = cF
+         Ys[as + bs] = Ms
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L142-L146` → after: `L142-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L142-L146) · [Before (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L142-L146)

```diff
-         0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
-         const cF = QF().subarray(sF + uF, sF + KF);
-         uF += MF.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
-       }
-       return CF = uF, sF
+         0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
+         const Ms = os().subarray(as + bs, as + Ps);
+         bs += Es.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
+       }
+       return Hs = bs, as
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173)

```diff
-       return DF = FF, LF = FF.exports, eF = cF, oF = null, kF = null, LF.GU5W(), LF
+       return Ss = ss, ps = ss.exports, cs = Ms, Fs = null, ds = null, ps.b8IL(), ps
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197)

```diff
-           if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
+           if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225)

```diff
-     var PF = IF(2729),
-       TF = IF(8427);
+     var ks = qs(2797),
+       xs = qs(8334);
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L240)

```diff
-     async function HF(FF, cF, sF) {
+     async function fs(ss, Ms, as) {
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245)

```diff
-           FF = await (0, PF.E)(new IF.U(IF(45232)), (0, TF.d)("bloxd_wasm_anim"))
+           ss = await (0, ks.E)(new qs.U(qs(45339)), (0, xs.c)("bloxd_wasm_anim"))
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247)

```diff
-           throw new dF((0, PF.H)(cF), cF)
+           throw new Ls((0, ks.I)(Ms), Ms)
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262)

```diff
-         return AF.CbF(Object.entries(FF).flat(), [...cF.mobTypes], [...cF.vehicleTypes], [...cF.mobAiStates], [...cF.playerPoses], "builtIns" in sF ? sF.builtIns : void 0)
+         return Ys.XFs(Object.entries(ss).flat(), [...Ms.mobTypes], [...Ms.vehicleTypes], [...Ms.mobAiStates], [...Ms.playerPoses], "builtIns" in as ? as.builtIns : void 0)
```

#### 29. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269)

```diff
-   8427: (FF, cF, IF) => {
+   8334: (ss, Ms, qs) => {
```

#### 30. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L271-L286` → after: `L271-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L271-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L286) · [Before (L271-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L286)

```diff
-       d: () => uF
-     });
-     var KF = IF(2729);
-     const sF = {
-       bloxd_wasm: () => "65b6462f4f21bc3a04e33243a2f3d17a20e97a7f5ef35962437ebdb345aea137",
-       bloxd_wasm_client: () => "103f9f9909fcb7e3f109b25deeb0c3e04c92dc779b61b2132aac1fd1d275e828",
-       bloxd_wasm_workers: () => "a05f7c5da708570c01406b15071b0e3a7a8b4510302e59d053bbd326079edc0a",
-       bloxd_wasm_models: () => "ada32179b2873b037d6e7d34bc6d4cdd4dce73b7f837d408d1a1a7532bd07bca",
-       bloxd_wasm_webgpu: () => "d90356f95d63016bcb6036ce46d4d3e20589e5593bcb507771f460c2fae4b49d",
-       bloxd_wasm_webgl: () => "7d0a81ac3c6904bb8ebf520e9441b7932d104fd2614d3c5a5bbda7fdb70b77cb",
-       bloxd_wasm_webgl1: () => "9aafc3b5e8ee90edd5a128c00739da723a4fab0bc16977b435ae4a27b1772124",
-       bloxd_wasm_replay: () => "1cd2024318a57856bd96cf0d151086bfd7fb1662f0d28d023b3bd0e724d49461",
-       bloxd_wasm_recorder: () => "3df11430bc8105dc00c7ae5d770724e31e2a010419ea0b66dd9e411987f69b5e",
-       bloxd_wasm_anim: () => "a39e1d11f8b8c295335ebdc705ae4adab0ec7edb8d3e01321a439075a8307c71",
-       bloxd_wasm_textures: () => "69c8552f80d0db4527ceeaee223d61c715c05bea1799cd54a2ab0e52799838c1",
-       bloxd_wasm_shader_pack: () => "46f5d05b409af74fb15dd35a52a471d937fca7e042e7abaa505e97fdb9b708af"
+       c: () => bs
+     });
+     var Ps = qs(2797);
+     const as = {
+       bloxd_wasm: () => "48be1c4938d3c595adadc0494f20a367540ccec60fa06598ea6f3b752bba69b7",
+       bloxd_wasm_client: () => "4ae2ddca78434a26795cd1a70d655b657db31976d4930b797421af66a47dc2c6",
+       bloxd_wasm_workers: () => "38e44a5ec948c3b460b5aa62d9028c1f78b8f37ccdbc9ab8e26d15cdda7afaac",
+       bloxd_wasm_models: () => "05fca761815eedf618dc64db75d0169d2c919292795f8cb48f88756513e5841b",
+       bloxd_wasm_webgpu: () => "ec095a0b640e9faf72a446929ee0e33252a3138b169ec0d0e347d1804614074a",
+       bloxd_wasm_webgl: () => "2aa42a672f99462efdcf87f1c49e72abf56ce0f646bd809c20d993d0474cb0f0",
+       bloxd_wasm_webgl1: () => "250fb336e46560713346b014ac8493b3174babaca6d66fb568c4f19be595084c",
+       bloxd_wasm_replay: () => "22a95994381b2cd0726ea4d562c6d37a6ffa1c153efdca927d753a74367a998d",
+       bloxd_wasm_recorder: () => "aec4d7e71137a8dbcd871ed46c49602b2ae9f707edb94e07eb42a1d39b8084bf",
+       bloxd_wasm_anim: () => "93596a4c48d47618f6a57790e7d9d1c6c3dc61489334a3ab3bbe76e8b71be750",
+       bloxd_wasm_textures: () => "e976dc8c974ceb2f25f0d3827452610b281609ff2be1537b7bee68fdcd339558",
+       bloxd_wasm_shader_pack: () => "7065086bc1f68ebd286319b0ce63d213d2f93376f0024736806b3573c7bbea71"
```

#### 31. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L288-L291` → after: `L288-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L288-L291) · [Before (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L288-L291)

```diff
-     var AF = IF(6362);
- 
-     function uF(FF) {
-       const cF = Object.prototype.hasOwnProperty.call(sF, FF) ? sF[FF]() : void 0;
+     var Ys = qs(6364);
+ 
+     function bs(ss) {
+       const Ms = Object.prototype.hasOwnProperty.call(as, ss) ? as[ss]() : void 0;
```

#### 32. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L294)

```diff
-         onMismatch: AF.x
+         onMismatch: Ys.v
```

#### 33. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L296)

```diff
-       throw new KF.j(`${FF} has no release digest, so this build refuses it`)
+       throw new Ps.g(`${ss} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (568 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5)

```diff
-   45204: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/bloxd_wasm_webgl_bg.6394f0109f28464a56f7.wasm"
+   45317: (ss, Ms, qs) => {
+     ss.exports = qs.p + "static/media/bloxd_wasm_webgl_bg.5cb9dc56dd395acacc5e.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7)

```diff
-   45196: (FF, cF, IF) => {
+   45311: (ss, Ms, qs) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14)

```diff
-       rJ: () => sF,
-       euF: () => AF,
+       Mi: () => as,
+       qgs: () => Ys,
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16)

```diff
-       BG: () => iF,
+       EX: () => gs,
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L19-L44` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L19-L44) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L19-L44)

```diff
-       wG: () => bF,
-       uH: () => oF,
-       buF: () => rF,
-       EG: () => GF,
-       gG: () => kF,
-       WG: () => QF,
-       vG: () => YF,
-       Fk: () => zF,
-       Ik: () => BF,
-       Kk: () => JF,
-       DuF: () => SF,
-       pJ: () => VF,
-       ik: () => tF,
-       LuF: () => RF,
-       CuF: () => pF,
-       xuF: () => fF,
- ... (10 more removed lines; see GitHub link above)
+       cX: () => vs,
+       pT: () => Fs,
+       kbs: () => zs,
+       SX: () => Xs,
+       pX: () => ds,
+       HX: () => os,
+       KX: () => Bs,
+       IX: () => Os,
+       kX: () => is,
+       xX: () => Ds,
+       Pgs: () => ts,
+       di: () => Gs,
+       AX: () => Zs,
+       ags: () => Us,
+       Ygs: () => Qs,
+       bgs: () => Ws,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L46)

```diff
-     class sF {
+     class as {
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L53)

```diff
-         Pc.okho(FF, 0)
+         xM.UneZ(ss, 0)
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L55-L56)

```diff
-       static AuF() {
-         return Pc.XLJR() >>> 0
+       static Kbs() {
+         return xM.oPXr() >>> 0
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L58-L59` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L58-L59) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L58-L59)

```diff
-       XuF() {
-         return Pc.AIa9(this.__wbg_ptr)
+       dgs() {
+         return xM.Qjjb(this.__wbg_ptr)
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L61-L62)

```diff
-       yuF() {
-         return Pc.OEHG(this.__wbg_ptr) >>> 0
+       ogs() {
+         return xM.gWzC(this.__wbg_ptr) >>> 0
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L64-L65)

```diff
-       luF(FF, cF, IF) {
-         return Pc.IfOe(this.__wbg_ptr, FF, cF, IF) >>> 0
+       Bgs(ss, Ms, qs) {
+         return xM.k55r(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L68)

```diff
-         return Pc.yIhD(this.__wbg_ptr, FF, cF, IF) >>> 0
+         return xM.e0dT(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L70-L71` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L70-L71) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L70-L71)

```diff
-       HuF() {
-         return Pc.r3ym(this.__wbg_ptr) >>> 0
+       Ogs() {
+         return xM.uSbs(this.__wbg_ptr) >>> 0
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L73-L74` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L73-L74) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L73-L74)

```diff
-       OuF(FF, cF, IF, KF, sF, AF, uF) {
-         return Pc.WK54(this.__wbg_ptr, FF, cF, IF, KF, sF, AF, uF)
+       Jgs(ss, Ms, qs, Ps, as, Ys, bs) {
+         return xM.pLew(this.__wbg_ptr, ss, Ms, qs, Ps, as, Ys, bs)
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L76-L77` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L76-L77) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L76-L77)

```diff
-       UuF(FF, cF, IF) {
-         return Pc.kijv(this.__wbg_ptr, FF, cF, IF) >>> 0
+       igs(ss, Ms, qs) {
+         return xM.CrHY(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L79-L80) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L79-L80)

```diff
-       huF() {
-         return Pc.iwfH(this.__wbg_ptr) >>> 0
+       Dgs() {
+         return xM.WAvK(this.__wbg_ptr) >>> 0
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L82-L83` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L82-L83) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L82-L83)

```diff
-       muF() {
-         return Pc.HYzC(this.__wbg_ptr) >>> 0
+       tgs() {
+         return xM.dRSi(this.__wbg_ptr) >>> 0
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L85-L86` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L86) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L86)

```diff
-       ZuF() {
-         return Pc.FfvY(this.__wbg_ptr) >>> 0
+       Zgs() {
+         return xM.hvww(this.__wbg_ptr) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89)

```diff
-         return Pc.cgrn(this.__wbg_ptr, FF, cF, IF) >>> 0
+         return xM.KR6a(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L91-L92` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L91-L92) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L91-L92)

```diff
-       juF(FF, cF, IF) {
-         return Pc.gAMJ(this.__wbg_ptr, FF, cF, IF) >>> 0
+       Ugs(ss, Ms, qs) {
+         return xM.Z9H1(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L94-L95) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L94-L95)

```diff
-       NuF() {
-         return Pc.p67w(this.__wbg_ptr) >>> 0
+       Qgs() {
+         return xM.ONyU(this.__wbg_ptr) >>> 0
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L98)

```diff
-       wuF(FF) {
-         return Pc.MDsY(this.__wbg_ptr, FF) >>> 0
+       Wgs(ss) {
+         return xM.kpV1(this.__wbg_ptr, ss) >>> 0
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L100-L101)

```diff
-       EuF(FF, cF, IF, KF, sF, AF) {
-         return Pc.a7q3(this.__wbg_ptr, FF, cF, IF, KF, sF, AF) >>> 0
+       Egs(ss, Ms, qs, Ps, as, Ys) {
+         return xM.heW7(this.__wbg_ptr, ss, Ms, qs, Ps, as, Ys) >>> 0
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L103-L104) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L103-L104)

```diff
-       guF() {
-         return Pc.jISc(this.__wbg_ptr) >>> 0
+       cgs() {
+         return xM.KWNW(this.__wbg_ptr) >>> 0
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L106-L107)

```diff
-       WuF() {
-         return Pc.Qekz(this.__wbg_ptr) >>> 0
+       Sgs() {
+         return xM.KEqg(this.__wbg_ptr) >>> 0
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L109-L110` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L110) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L110)

```diff
-       vuF(FF) {
-         return Pc.kH0i(this.__wbg_ptr, FF) >>> 0
+       pgs(ss) {
+         return xM.hEJK(this.__wbg_ptr, ss) >>> 0
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L112-L113` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L112-L113) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L112-L113)

```diff
-       FiF(FF) {
-         return Pc.ANSp(this.__wbg_ptr, FF) >>> 0
+       Hgs(ss) {
+         return xM.sUQQ(this.__wbg_ptr, ss) >>> 0
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L115-L116` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L115-L116) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L115-L116)

```diff
-       ciF(FF) {
-         return Pc.PccR(this.__wbg_ptr, FF) >>> 0
+       Kgs(ss) {
+         return xM.ZUSj(this.__wbg_ptr, ss) >>> 0
```

#### 29. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L118-L119) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L118-L119)

```diff
-       IiF(FF) {
-         return Pc.GxfM(this.__wbg_ptr, FF) >>> 0
+       ngs(ss) {
+         return xM.iQgp(this.__wbg_ptr, ss) >>> 0
```

#### 30. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L122) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L122)

```diff
-       KiF(FF) {
-         return Pc.Ubk1(this.__wbg_ptr, FF) >>> 0
+       Igs(ss) {
+         return xM.NPg8(this.__wbg_ptr, ss) >>> 0
```

#### 31. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L124-L125` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L124-L125) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L124-L125)

```diff
-       AiF() {
-         const FF = Pc.f6jh(this.__wbg_ptr);
+       Lgs() {
+         const ss = xM.pVaq(this.__wbg_ptr);
```

#### 32. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L127)

```diff
-         return Pc.S3zT(FF[0], 4 * FF[1], 4), cF
+         return xM.KEIb(ss[0], 4 * ss[1], 4), Ms
```

#### 33. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L129-L130) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L129-L130)

```diff
-       frame(FF, cF, IF, KF, sF, AF) {
-         return Pc.CvC7(this.__wbg_ptr, FF, cF, IF, KF, sF, AF) >>> 0
+       frame(ss, Ms, qs, Ps, as, Ys) {
+         return xM.hO2L(this.__wbg_ptr, ss, Ms, qs, Ps, as, Ys) >>> 0
```

#### 34. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L132-L133` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L132-L133) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L132-L133)

```diff
-       iiF(FF) {
-         return 0 !== Pc.idVy(this.__wbg_ptr, FF)
+       lgs(ss) {
+         return 0 !== xM.ZEP7(this.__wbg_ptr, ss)
```

#### 35. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L136)

```diff
-         return Pc.AhJE(this.__wbg_ptr) >>> 0
+         return xM.sv0T(this.__wbg_ptr) >>> 0
```

#### 36. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L138-L139) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L138-L139)

```diff
-       biF(FF, cF) {
-         return Pc.lQbP(this.__wbg_ptr, FF, cF) >>> 0
+       Ags(ss, Ms) {
+         return xM.u76F(this.__wbg_ptr, ss, Ms) >>> 0
```

#### 37. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L141-L142` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L142) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L142)

```diff
-       oiF(FF) {
-         return Pc.DbhK(this.__wbg_ptr, FF) >>> 0
+       fgs(ss) {
+         return xM.NnmF(this.__wbg_ptr, ss) >>> 0
```

#### 38. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L145)

```diff
-         return Pc.BNs5(this.__wbg_ptr) >>> 0
+         return xM.Dnrk(this.__wbg_ptr) >>> 0
```

#### 39. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L147-L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L147-L148)

```diff
-       riF() {
-         return Pc.jxFi(this.__wbg_ptr) >>> 0
+       Rgs() {
+         return xM.bMGX(this.__wbg_ptr) >>> 0
```

#### 40. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L151)

```diff
-         return Pc.NqS2(this.__wbg_ptr) >>> 0
+         return xM.D3iw(this.__wbg_ptr) >>> 0
```

#### 41. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L153-L154` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153-L154) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153-L154)

```diff
-       GiF(FF, cF, IF, KF, sF) {
-         return Pc.ztFP(this.__wbg_ptr, FF, cF, IF, KF, sF) >>> 0
+       Cgs(ss, Ms, qs, Ps, as) {
+         return xM.eVZn(this.__wbg_ptr, ss, Ms, qs, Ps, as) >>> 0
```

#### 42. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157)

```diff
-       kiF(FF, cF, IF) {
-         return Pc.jTVU(this.__wbg_ptr, FF, cF, IF) >>> 0
+       egs(ss, Ms, qs) {
+         return xM.ayRW(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 43. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L160) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L160)

```diff
-       QiF(FF, cF, IF, KF) {
-         return Pc.GnR6(this.__wbg_ptr, FF, cF, IF, KF) >>> 0
+       hgs(ss, Ms, qs, Ps) {
+         return xM.dn8t(this.__wbg_ptr, ss, Ms, qs, Ps) >>> 0
```

#### 44. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L162-L163` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L162-L163) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L162-L163)

```diff
-       YiF(FF, cF, IF) {
-         return Pc.vEvy(this.__wbg_ptr, FF, cF, IF) >>> 0
+       Ngs(ss, Ms, qs) {
+         return xM.L2rC(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 45. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L165-L166` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L165-L166) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L165-L166)

```diff
-       ziF(FF, cF) {
-         return Pc.GXJZ(this.__wbg_ptr, FF, cF) >>> 0
+       ugs(ss, Ms) {
+         return xM.vQTw(this.__wbg_ptr, ss, Ms) >>> 0
```

#### 46. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L168-L169)

```diff
-       BiF(FF) {
-         return Pc.kMPu(this.__wbg_ptr, FF) >>> 0
+       Vgs(ss) {
+         return xM.KSt5(this.__wbg_ptr, ss) >>> 0
```

#### 47. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L172)

```diff
-         return Pc.UmEJ(this.__wbg_ptr) >>> 0
+         return xM.XMdf(this.__wbg_ptr) >>> 0
```

#### 48. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L174-L175` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L174-L175) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L174-L175)

```diff
-       JiF() {
-         return Pc.c5e7(this.__wbg_ptr) >>> 0
+       wgs() {
+         return xM.i6aS(this.__wbg_ptr) >>> 0
```

#### 49. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L178)

```diff
-         return Pc.I0Uj(this.__wbg_ptr) >>> 0
+         return xM.KjCP(this.__wbg_ptr) >>> 0
```

#### 50. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L180-L181` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L180-L181) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L180-L181)

```diff
-       SiF(FF) {
-         return Pc.cg0n(this.__wbg_ptr, FF) >>> 0
+       rgs(ss) {
+         return xM.ha4s(this.__wbg_ptr, ss) >>> 0
```

#### 51. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L183-L184` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L183-L184) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L183-L184)

```diff
-       ViF() {
-         return Pc.utJC(this.__wbg_ptr) >>> 0
+       jgs() {
+         return xM.gPTL(this.__wbg_ptr) >>> 0
```

#### 52. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L186-L187` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L186-L187) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L186-L187)

```diff
-       tiF() {
-         return Pc.uwdW(this.__wbg_ptr) >>> 0
+       mgs() {
+         return xM.ke61(this.__wbg_ptr) >>> 0
```

#### 53. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L190)

```diff
-         const IF = Pc.W2mW(FF, cF);
+         const qs = xM.QOPm(ss, Ms);
```

#### 54. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L193-L194` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L193-L194) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L193-L194)

```diff
-       RiF(FF) {
-         return Pc.VOPk(this.__wbg_ptr, FF) >>> 0
+       Mvs(ss) {
+         return xM.Yess(this.__wbg_ptr, ss) >>> 0
```

#### 55. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L197)

```diff
-         return Pc.QYZX(this.__wbg_ptr) >>> 0
+         return xM.GfMd(this.__wbg_ptr) >>> 0
```

#### 56. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L199-L200` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L200) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L200)

```diff
-       piF(FF, cF) {
-         return Pc.E32g(this.__wbg_ptr, FF, cF) >>> 0
+       Pvs(ss, Ms) {
+         return xM.xA4a(this.__wbg_ptr, ss, Ms) >>> 0
```

#### 57. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L202-L203)

```diff
-       MiF(FF) {
-         return Pc.V6wQ(this.__wbg_ptr, FF) >>> 0
+       Yvs(ss) {
+         return xM.TxA8(this.__wbg_ptr, ss) >>> 0
```

#### 58. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L205-L206` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L205-L206) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L205-L206)

```diff
-       eiF(FF, cF, IF, KF) {
-         return Pc.RwWl(this.__wbg_ptr, FF, cF, IF, KF) >>> 0
+       bvs(ss, Ms, qs, Ps) {
+         return xM.uTxH(this.__wbg_ptr, ss, Ms, qs, Ps) >>> 0
```

#### 59. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L208-L209` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L208-L209) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L208-L209)

```diff
-       fiF(FF) {
-         return Pc.Arkg(this.__wbg_ptr, FF) >>> 0
+       avs(ss) {
+         return xM.otKY(this.__wbg_ptr, ss) >>> 0
```

#### 60. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L211-L212` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L211-L212) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L211-L212)

```diff
-       DiF() {
-         Pc.ajWD(this.__wbg_ptr)
+       gvs() {
+         xM.hnFU(this.__wbg_ptr)
```

#### 61. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L214-L215` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L214-L215) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L214-L215)

```diff
-       LiF() {
-         Pc.AGTB(this.__wbg_ptr)
+       vvs() {
+         xM.xi2G(this.__wbg_ptr)
```

#### 62. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L218)

```diff
-         return Pc.Bhrj(this.__wbg_ptr, FF, cF) >>> 0
+         return xM.s3RM(this.__wbg_ptr, ss, Ms) >>> 0
```

#### 63. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221)

```diff
-       CiF(FF) {
-         Pc.lD8g(this.__wbg_ptr, FF)
+       Fvs(ss) {
+         xM.qg9y(this.__wbg_ptr, ss)
```

#### 64. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L224)

```diff
-       xiF(FF) {
-         return Pc.LO3d(this.__wbg_ptr, FF)
+       zvs(ss) {
+         return xM.AAtn(this.__wbg_ptr, ss)
```

#### 65. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L226-L227)

```diff
-       aiF() {
-         return Pc.feVy(this.__wbg_ptr) >>> 0
+       Xvs() {
+         return xM.SaEb(this.__wbg_ptr) >>> 0
```

#### 66. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L230)

```diff
-         return Pc.Shmn(this.__wbg_ptr) >>> 0
+         return xM.KBqG(this.__wbg_ptr) >>> 0
```

#### 67. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L232-L233)

```diff
-       PiF() {
-         return Pc.IjVG(this.__wbg_ptr) >>> 0
+       ovs() {
+         return xM.eL1X(this.__wbg_ptr) >>> 0
```

#### 68. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L235-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L235-L236) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L235-L236)

```diff
-       nuF(FF) {
-         return Pc.plRP(this.__wbg_ptr, FF) >>> 0
+       Ggs(ss) {
+         return xM.zPdY(this.__wbg_ptr, ss) >>> 0
```

#### 69. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L238-L239` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L238-L239) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L238-L239)

```diff
-       TiF(FF) {
-         return Pc.rp97(this.__wbg_ptr, FF) >>> 0
+       Bvs(ss) {
+         return xM.CbUI(this.__wbg_ptr, ss) >>> 0
```

#### 70. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L241-L242)

```diff
-       diF(FF) {
-         return Pc.kZ5a(this.__wbg_ptr, FF) >>> 0
+       Ovs(ss) {
+         return xM.NL7m(this.__wbg_ptr, ss) >>> 0
```

#### 71. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245)

```diff
-       XiF(FF) {
-         return Pc.M3cw(this.__wbg_ptr, FF) >>> 0
+       Jvs(ss) {
+         return xM.jaMF(this.__wbg_ptr, ss) >>> 0
```

#### 72. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L248)

```diff
-         return Pc.KTNz(this.__wbg_ptr, FF, cF, IF) >>> 0
+         return xM.pa6s(this.__wbg_ptr, ss, Ms, qs) >>> 0
```

#### 73. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L250-L251)

```diff
-       yiF(FF) {
-         return Pc.GzEG(this.__wbg_ptr, FF) >>> 0
+       ivs(ss) {
+         return xM.WcYx(this.__wbg_ptr, ss) >>> 0
```
