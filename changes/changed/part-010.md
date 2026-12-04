# Changed — Bundle Modifications Report (Part 010 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `10 / 235` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (1747 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1183. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10377-L10379` → after: `L10378-L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10378-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10378-L10380) · [Before (L10377-L10379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10377-L10379)

```diff
-             return `${IF.slice(0,Math.max(IF.lastIndexOf(" "),wF/2)).replace(/[\s,.;:]+$/,"")}\u2026`
-           }(null !== cF && void 0 !== cF ? cF : ""),
-           AF = null !== (KF = WF.get(FF)) && void 0 !== KF ? KF : [];
+             return `${qs.slice(0,Math.max(qs.lastIndexOf(" "),ws/2)).replace(/[\s,.;:]+$/,"")}\u2026`
+           }(null !== Ms && void 0 !== Ms ? Ms : ""),
+           Ys = null !== (Ps = sM.get(ss)) && void 0 !== Ps ? Ps : [];
```

#### 1184. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10381-L10382` → after: `L10382-L10383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10382-L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10382-L10383) · [Before (L10381-L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10381-L10382)

```diff
-         ("" === sF || AF.includes(sF) || WF.set(FF, [...AF, sF]), "" !== sF) && Ic.set(FF, [...null !== (uF = Ic.get(FF)) && void 0 !== uF ? uF : [], {
-           why: sF,
+         ("" === as || Ys.includes(as) || sM.set(ss, [...Ys, as]), "" !== as) && aM.set(ss, [...null !== (bs = aM.get(ss)) && void 0 !== bs ? bs : [], {
+           why: as,
```

#### 1185. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10395-L10396` → after: `L10396-L10397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10396-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10396-L10397) · [Before (L10395-L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10395-L10396)

```diff
-         var sF, AF;
-         const uF = (0, mF.i)(null !== (sF = zF[FF]) && void 0 !== sF ? sF : "", cF, IF, YF);
+         var as, Ys;
+         const bs = (0, es.f)(null !== (as = Os[ss]) && void 0 !== as ? as : "", Ms, qs, Bs);
```

#### 1186. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10402` → after: `L10403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10403) · [Before (L10402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10402)

```diff
-         }), Ac(FF, null !== KF && void 0 !== KF ? KF : uF.prefab.title, uF.text), Yc.push({
+         }), gM(ss, null !== Ps && void 0 !== Ps ? Ps : bs.prefab.title, bs.text), JM.push({
```

#### 1187. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10408` → after: `L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10409) · [Before (L10408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10408)

```diff
-           setup: null !== (AF = uF.prefab.setup) && void 0 !== AF ? AF : null
+           setup: null !== (Ys = bs.prefab.setup) && void 0 !== Ys ? Ys : null
```

#### 1188. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10415` → after: `L10416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10416) · [Before (L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10415)

```diff
-         for (const sF of KF.calls) Rc(FF, sF.name, sF.settings, IF);
+         for (const as of Ps.calls) QM(ss, as.name, as.settings, qs);
```

#### 1189. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10422` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10423) · [Before (L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10422)

```diff
-       Mc = (0, PF.h)(FF, cF),
+       cM = (0, ks.n)(ss, Ms),
```

#### 1190. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10427` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10428) · [Before (L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10427)

```diff
-       const FF = null !== (Lc = Dc.get(oF.name)) && void 0 !== Lc ? Lc : 0;
+       const ss = null !== (HM = pM.get(Fs.name)) && void 0 !== HM ? HM : 0;
```

#### 1191. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10437` → after: `L10438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10438) · [Before (L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10437)

```diff
-             path: null !== (Cc = null !== (xc = null !== (ac = oF.args.path) && void 0 !== ac ? ac : bF) && void 0 !== xc ? xc : uF) && void 0 !== Cc ? Cc : void 0
+             path: null !== (KM = null !== (nM = null !== (IM = Fs.args.path) && void 0 !== IM ? IM : vs) && void 0 !== nM ? nM : bs) && void 0 !== KM ? KM : void 0
```

#### 1192. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10447-L10448` → after: `L10448-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10448-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10448-L10449) · [Before (L10447-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10447-L10448)

```diff
-         MF = (0, GF.e)(cF.name),
-         eF = `${cF.name}\n${JSON.stringify({...cF.args,why:void 0})}`,
+         Es = (0, Xs.b)(Ms.name),
+         cs = `${Ms.name}\n${JSON.stringify({...Ms.args,why:void 0})}`,
```

#### 1193. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10452` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10453) · [Before (L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10452)

```diff
-         if (Qc.add(eF), (0, GF.i)(cF.name)) {
+         if (OM.add(cs), (0, Xs.e)(Ms.name)) {
```

#### 1194. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10468` → after: `L10469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10469) · [Before (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10468)

```diff
-           const FF = void 0 !== iF && "" !== iF.trim() ? DF(iF) : void 0 === bF ? null !== uF && void 0 !== uF ? uF : "index.js" : null;
+           const ss = void 0 !== gs && "" !== gs.trim() ? Ss(gs) : void 0 === vs ? null !== bs && void 0 !== bs ? bs : "index.js" : null;
```

#### 1195. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10472` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10473) · [Before (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10472)

```diff
-             Rc(FF, cF.args.name, null !== (qc = cF.args.settings) && void 0 !== qc ? qc : "", cF.args.why)
+             QM(ss, Ms.args.name, null !== (kM = Ms.args.settings) && void 0 !== kM ? kM : "", Ms.args.why)
```

#### 1196. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10479` → after: `L10480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10480) · [Before (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10479)

```diff
-           if (0 === Vc.length) Vc = (0, AF.h)(null !== (Pc = cF.args.steps) && void 0 !== Pc ? Pc : "")
+           if (0 === ZM.length) ZM = (0, Ys.c)(null !== (xM = Ms.args.steps) && void 0 !== xM ? xM : "")
```

#### 1197. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10482` → after: `L10483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10483) · [Before (L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10482)

```diff
-           const FF = (0, sF.g)(null !== (Tc = cF.args.note) && void 0 !== Tc ? Tc : "");
+           const ss = (0, as.g)(null !== (LM = Ms.args.note) && void 0 !== LM ? LM : "");
```

#### 1198. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10496-L10497` → after: `L10497-L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10497-L10498) · [Before (L10496-L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10496-L10497)

```diff
-           if ((0, PF.c)(cF)) {
-             if (void 0 !== kF && ("" === kF.trim() && !ec || vF(ic(kF), void 0 === iF ? "" : null !== (Xc = zF[DF(iF)]) && void 0 !== Xc ? Xc : ""))) RF(cF.name, void 0 === iF ? null : DF(iF), "placeholder");
+           if ((0, ks.f)(Ms)) {
+             if (void 0 !== ds && ("" === ds.trim() && !SM || MM(FM(ds), void 0 === gs ? "" : null !== (lM = Os[Ss(gs)]) && void 0 !== lM ? lM : ""))) Us(Ms.name, void 0 === gs ? null : Ss(gs), "placeholder");
```

#### 1199. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10499` → after: `L10500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10500) · [Before (L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10499)

```diff
-             else if (void 0 !== iF && xF(DF(iF)) && "" !== (null !== (yc = IF[DF(iF)]) && void 0 !== yc ? yc : "").trim()) RF(cF.name, DF(iF), "unread", void 0 === kF ? void 0 : {
+             else if (void 0 !== gs && Ks(Ss(gs)) && "" !== (null !== (AM = qs[Ss(gs)]) && void 0 !== AM ? AM : "").trim()) Us(Ms.name, Ss(gs), "unread", void 0 === ds ? void 0 : {
```

#### 1200. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10507-L10508` → after: `L10508-L10509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10508-L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10508-L10509) · [Before (L10507-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10507-L10508)

```diff
-                   sF = KF && !(0, mF.o)(IF, KF.prefab) ? (0, mF.w)(IF, KF.prefab, KF.settings, YF) : null;
-                 zF[FF] = sF && !("error" in sF) ? sF.text : IF, BF.add(FF), Ac(FF, cF.args.why, kF)
+                   as = Ps && !(0, es.l)(qs, Ps.prefab) ? (0, es.r)(qs, Ps.prefab, Ps.settings, Bs) : null;
+                 Os[ss] = as && !("error" in as) ? as.text : qs, is.add(ss), gM(ss, Ms.args.why, ds)
```

#### 1201. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10516-L10517` → after: `L10517-L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10517-L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10517-L10518) · [Before (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10516-L10517)

```diff
-             KF = void 0 === IF ? void 0 : (0, rF.d)(IF),
-             sF = null === FF ? "" : null !== (lc = zF[FF]) && void 0 !== lc ? lc : "",
+             Ps = void 0 === qs ? void 0 : (0, zs.c)(qs),
+             as = null === ss ? "" : null !== (fM = Os[ss]) && void 0 !== fM ? fM : "",
```

#### 1202. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10520-L10521` → after: `L10521-L10522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10521-L10522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10521-L10522) · [Before (L10520-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10520-L10521)

```diff
-             bF = "replace_function" === cF.name && void 0 !== uF && void 0 !== KF && sc.test(KF) && (0, XF.w)(uF.prefab.code).has(KF),
-             oF = null === FF || void 0 === VF || void 0 === IF ? null : bF ? null !== (Hc = null === (Oc = (0, XF.h)(sF, AF, {
+             vs = "replace_function" === Ms.name && void 0 !== bs && void 0 !== Ps && bM.test(Ps) && (0, Ts.s)(bs.prefab.code).has(Ps),
+             Fs = null === ss || void 0 === Gs || void 0 === qs ? null : vs ? null !== (RM = null === (yM = (0, Ts.h)(as, Ys, {
```

#### 1203. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10524-L10525` → after: `L10525-L10526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10525-L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10525-L10526) · [Before (L10524-L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10524-L10525)

```diff
-             })) || void 0 === Oc ? void 0 : Oc.text) && void 0 !== Hc ? Hc : null : "replace_function" === cF.name ? (0, rF.q)(sF, IF, AF) : (0, rF.j)(sF, IF, AF);
-           null === FF || null === oF ? RF(cF.name, FF, (0, PF.c)(cF) ? "brokenCode" : "missingArgs") : vF(AF, sF) ? RF(cF.name, FF, "placeholder") : "replace_function" === cF.name && xF(FF) && (0, rF.s)(sF, null !== IF && void 0 !== IF ? IF : "", AF) ? (RF(cF.name, FF, "unread",  … [truncated]
+             })) || void 0 === yM ? void 0 : yM.text) && void 0 !== RM ? RM : null : "replace_function" === Ms.name ? (0, zs.p)(as, qs, Ys) : (0, zs.i)(as, qs, Ys);
+           null === ss || null === Fs ? Us(Ms.name, ss, (0, ks.f)(Ms) ? "brokenCode" : "missingArgs") : MM(Ys, as) ? Us(Ms.name, ss, "placeholder") : "replace_function" === Ms.name && Ks(ss) && (0, zs.r)(as, null !== qs && void 0 !== qs ? qs : "", Ys) ? (Us(Ms.name, ss, "unread",  … [truncated]
```

#### 1204. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10530-L10540` → after: `L10531-L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10531-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10531-L10541) · [Before (L10530-L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10530-L10540)

```diff
-           const FF = !0 === (null === (Uc = MF._meta) || void 0 === Uc ? void 0 : Uc.appliesAtOnce) ? null !== bF && void 0 !== bF ? bF : uF : void 0 === iF ? null : DF(iF),
-             IF = null === FF ? "" : null !== (hc = zF[FF]) && void 0 !== hc ? hc : "",
-             sF = (0, PF.c)(cF) && void 0 !== QF,
-             AF = sF ? (0, SF.h)(IF, QF) : null,
-             oF = null === AF && void 0 !== QF && QF.includes("\\n") ? (0, SF.h)(IF, (0, PF.n)(QF)) : null,
-             GF = null !== AF && void 0 !== AF ? AF : oF,
-             kF = null !== oF ? (0, PF.n)(null !== JF && void 0 !== JF ? JF : "") : null !== JF && void 0 !== JF ? JF : "",
-             YF = null !== oF && void 0 !== QF ? (0, PF.n)(QF) : null !== QF && void 0 !== QF ? QF : "",
-             VF = null === GF || void 0 === QF ? kF : (0, SF.p)(IF.slice(GF.from, GF.to), (0, SF.l)(IF, GF, YF, kF), (0, SF.i)(IF.slice(GF.to)));
-           if (null === FF || null === GF) RF(cF.name, FF, sF ? "noMatch" : "missingArgs", {
-             closest: sF ? (0, SF.e)(IF, QF) : null,
+           const ss = !0 === (null === (CM = Es._meta) || void 0 === CM ? void 0 : CM.appliesAtOnce) ? null !== vs && void 0 !== vs ? vs : bs : void 0 === gs ? null : Ss(gs),
+             qs = null === ss ? "" : null !== (eM = Os[ss]) && void 0 !== eM ? eM : "",
+             as = (0, ks.f)(Ms) && void 0 !== os,
+             Ys = as ? (0, ts.m)(qs, os) : null,
+             Fs = null === Ys && void 0 !== os && os.includes("\\n") ? (0, ts.m)(qs, (0, ks.p)(os)) : null,
+             Xs = null !== Ys && void 0 !== Ys ? Ys : Fs,
+             ds = null !== Fs ? (0, ks.p)(null !== Ds && void 0 !== Ds ? Ds : "") : null !== Ds && void 0 !== Ds ? Ds : "",
+             Bs = null !== Fs && void 0 !== os ? (0, ks.p)(os) : null !== os && void 0 !== os ? os : "",
+             Gs = null === Xs || void 0 === os ? ds : (0, ts.s)(qs.slice(Xs.from, Xs.to), (0, ts.r)(qs, Xs, Bs, ds), (0, ts.p)(qs.slice(Xs.to)));
+           if (null === ss || null === Xs) Us(Ms.name, ss, as ? "noMatch" : "missingArgs", {
+             closest: as ? (0, ts.i)(qs, os) : null,
```

#### 1205. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10546` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10547) · [Before (L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10546)

```diff
-             const sF = CF(FF) ? (0, rF.n)(IF, GF.from, GF.to, null !== QF && void 0 !== QF ? QF : "", kF) : null,
+             const as = Hs(ss) ? (0, zs.n)(qs, Xs.from, Xs.to, null !== os && void 0 !== os ? os : "", ds) : null,
```

#### 1206. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10553` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10554) · [Before (L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10553)

```diff
-             zF[FF] = null !== (mc = null !== sF && void 0 !== sF ? sF : AF ? fF(IF, YF, kF, GF) : null) && void 0 !== mc ? mc : IF.slice(0, GF.from) + VF + IF.slice(GF.to), BF.add(FF), Ac(FF, cF.args.why, VF)
+             Os[ss] = null !== (hM = null !== as && void 0 !== as ? as : Ys ? Ws(qs, Bs, ds, Xs) : null) && void 0 !== hM ? hM : qs.slice(0, Xs.from) + Gs + qs.slice(Xs.to), is.add(ss), gM(ss, Ms.args.why, Gs)
```

#### 1207. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10559` → after: `L10560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10560) · [Before (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10559)

```diff
-     if (tF = void 0, pF = JF((0, PF.k)(pF), Mc.length > 0), 0 === Mc.length) {
+     if (Zs = void 0, Qs = Ds((0, ks.o)(Qs), cM.length > 0), 0 === cM.length) {
```

#### 1208. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10563-L10564` → after: `L10564-L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10564-L10565) · [Before (L10563-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10563-L10564)

```diff
-         KF = null !== (nc = null !== bF && void 0 !== bF ? bF : uF) && void 0 !== nc ? nc : "index.js",
-         sF = null !== (Zc = zF[KF]) && void 0 !== Zc ? Zc : "";
+         Ps = null !== (NM = null !== vs && void 0 !== vs ? vs : bs) && void 0 !== NM ? NM : "index.js",
+         as = null !== (uM = Os[Ps]) && void 0 !== uM ? uM : "";
```

#### 1209. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10566` → after: `L10567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10567) · [Before (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10566)

```diff
-       else if (null !== IF && uc.test(IF) && !vF(IF, sF) && ! function(FF, cF) {
+       else if (null !== qs && vM.test(qs) && !MM(qs, as) && ! function(ss, Ms) {
```

#### 1210. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10568-L10569` → after: `L10569-L10570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10569-L10570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10569-L10570) · [Before (L10568-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10568-L10569)

```diff
-           return IF.length >= 10 && 2 * (0, SF.b)(Fc(FF), IF) < IF.length
-         }(IF, sF)) {
+           return qs.length >= 10 && 2 * (0, ts.e)(qM(ss), qs) < qs.length
+         }(qs, as)) {
```

#### 1211. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10574` → after: `L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10575) · [Before (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10574)

```diff
-     for (const sF of BF) {
+     for (const as of is) {
```

#### 1212. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10576` → after: `L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10577) · [Before (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10576)

```diff
-       if (CF(sF)) {
+       if (Hs(as)) {
```

#### 1213. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10579-L10582` → after: `L10580-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10580-L10583) · [Before (L10579-L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10579-L10582)

```diff
-         zF[sF] = hF(UF(FF ? zF[sF] : zF[sF].replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")), null !== (Nc = IF[sF]) && void 0 !== Nc ? Nc : "");
-         const cF = new Set(Object.keys(zF).filter((FF => FF !== sF && CF(FF))).flatMap((FF => [...(0, XF.w)(zF[FF])]))),
-           KF = (0, mF.e)(zF[sF], cF);
-         zF[sF] = KF.text, Bc.push(...KF.added)
+         Os[as] = Cs(ys(ss ? Os[as] : Os[as].replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")), null !== (wM = qs[as]) && void 0 !== wM ? wM : "");
+         const Ms = new Set(Object.keys(Os).filter((ss => ss !== as && Hs(ss))).flatMap((ss => [...(0, Ts.s)(Os[ss])]))),
+           Ps = (0, es.d)(Os[as], Ms);
+         Os[as] = Ps.text, DM.push(...Ps.added)
```

#### 1214. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10584-L10589` → after: `L10585-L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10585-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10585-L10590) · [Before (L10584-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10584-L10589)

```diff
-       const FF = null !== (jc = IF[sF]) && void 0 !== jc ? jc : "",
-         cF = oF(kc(Gc(zF[sF])), CF(sF) ? iF : [], FF);
-       if (zF[sF] = cF.code, CF(sF)) {
-         const cF = (0, KF.l)(sF);
-         zF[sF] = qF(zF[sF], FF, cF), zF[sF] = LF(zF[sF], FF, cF);
-         for (const IF of null !== (wc = Ic.get(sF)) && void 0 !== wc ? wc : []) {
+       const ss = null !== (VM = qs[as]) && void 0 !== VM ? VM : "",
+         Ms = Fs(BM(oM(Os[as])), Hs(as) ? gs : [], ss);
+       if (Os[as] = Ms.code, Hs(as)) {
+         const Ms = (0, Ps.q)(as);
+         Os[as] = Is(Os[as], ss, Ms), Os[as] = ps(Os[as], ss, Ms);
+         for (const qs of null !== (rM = aM.get(as)) && void 0 !== rM ? rM : []) {
```

#### 1215. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10597-L10599` → after: `L10598-L10600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10598-L10600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10598-L10600) · [Before (L10597-L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10597-L10599)

```diff
-       const FF = KF.problems.length > 0 ? ` Kept as it was: ${KF.problems.join("; ")}.` : "",
-         cF = KF.fixed.length > 0 ? ` Names changed to real ones: ${KF.fixed.join(", ")}.` : "";
-       pF += `\n\nThis uses the ready-made ${KF.title}.${cF}${FF}${KF.setup?` ${KF.setup}`:""}`
+       const ss = Ps.problems.length > 0 ? ` Kept as it was: ${Ps.problems.join("; ")}.` : "",
+         Ms = Ps.fixed.length > 0 ? ` Names changed to real ones: ${Ps.fixed.join(", ")}.` : "";
+       Qs += `\n\nThis uses the ready-made ${Ps.title}.${Ms}${ss}${Ps.setup?` ${Ps.setup}`:""}`
```

#### 1216. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10603` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10604) · [Before (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10603)

```diff
-         to: sF
+         to: as
```

#### 1217. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10605` → after: `L10606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10606) · [Before (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10605)

```diff
-       of EF) pF += `\n\nI renamed \`${KF}\` to \`${sF}\`, the name World Code calls.`;
+       of rs) Qs += `\n\nI renamed \`${Ps}\` to \`${as}\`, the name World Code calls.`;
```

#### 1218. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10609` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10610) · [Before (L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10609)

```diff
-       const FF = null !== (gc = IF[KF]) && void 0 !== gc ? gc : "";
+       const ss = null !== (mM = qs[Ps]) && void 0 !== mM ? mM : "";
```

#### 1219. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10647-L10648` → after: `L10648-L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10648-L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10648-L10649) · [Before (L10647-L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10647-L10648)

```diff
-     let sF = 0;
-     for (; sF < IF.length && sF < KF.length && IF[sF] === KF[sF];) sF++;
+     let as = 0;
+     for (; as < qs.length && as < Ps.length && qs[as] === Ps[as];) as++;
```

#### 1220. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10651-L10653` → after: `L10652-L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10652-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10652-L10654) · [Before (L10651-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10651-L10653)

```diff
-     for (; AF > sF && uF > sF && IF[AF - 1] === KF[uF - 1];) AF--, uF--;
-     const iF = IF.slice(sF, AF),
-       bF = KF.slice(sF, uF),
+     for (; Ys > as && bs > as && qs[Ys - 1] === Ps[bs - 1];) Ys--, bs--;
+     const gs = qs.slice(as, Ys),
+       vs = Ps.slice(as, bs),
```

#### 1221. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10659` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10660) · [Before (L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10659)

```diff
-     const rF = IF.slice(0, sF).map((FF => ({
+     const zs = qs.slice(0, as).map((ss => ({
```

#### 1222. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10681` → after: `L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10682) · [Before (L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10681)

```diff
- }, 56152: (FF, cF, IF) => {
+ }, 56264: (ss, Ms, qs) => {
```

#### 1223. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10683-L10684` → after: `L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10684) · [Before (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10683-L10684)

```diff
-     d: () => YF,
-     f: () => QF,
+     c: () => Bs,
```

#### 1224. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10686-L10687` → after: `L10686-L10688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10686-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10686-L10688) · [Before (L10686-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10686-L10687)

```diff
-     j: () => fF,
-     k: () => oF,
+     h: () => zs,
+     i: () => Ws,
+     l: () => Fs,
```

#### 1225. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10689-L10690` → after: `L10690-L10691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10690-L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10690-L10691) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10689-L10690)

```diff
-     q: () => JF,
-     s: () => SF,
+     p: () => Ds,
+     r: () => ts,
```

#### 1226. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10693-L10695` → after: `L10694-L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10694-L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10694-L10696) · [Before (L10693-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10693-L10695)

```diff
-   var KF = IF(56054),
-     sF = IF.n(KF),
-     AF = IF(56160);
+   var Ps = qs(56172),
+     as = qs.n(Ps),
+     Ys = qs(56267);
```

#### 1227. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10698` → after: `L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10699) · [Before (L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10698)

```diff
-     return sF().isFunctionExpression(FF) || sF().isArrowFunction(FF)
+     return as().isFunctionExpression(ss) || as().isArrowFunction(ss)
```

#### 1228. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10702-L10703` → after: `L10703-L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10703-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10703-L10704) · [Before (L10702-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10702-L10703)

```diff
-     return sF().isExpressionStatement(FF) && sF().isBinaryExpression(FF.expression) && sF().isPropertyAccessExpression(FF.expression.left) && ! function(FF) {
-       return sF().isIdentifier(FF) && ("globalThis" === FF.text || "window" === FF.text || "self" === FF.text)
+     return as().isExpressionStatement(ss) && as().isBinaryExpression(ss.expression) && as().isPropertyAccessExpression(ss.expression.left) && ! function(ss) {
+       return as().isIdentifier(ss) && ("globalThis" === ss.text || "window" === ss.text || "self" === ss.text)
```

#### 1229. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10709` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10710) · [Before (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10709)

```diff
-     for (const uF of (null !== (AF = sF().getLeadingCommentRanges(FF, cF.getFullStart())) && void 0 !== AF ? AF : []).reverse()) {
+     for (const bs of (null !== (Ys = as().getLeadingCommentRanges(ss, Ms.getFullStart())) && void 0 !== Ys ? Ys : []).reverse()) {
```

#### 1230. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10718` → after: `L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10719) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10718)

```diff
-     return cF ? sF().createSourceFile("worldCode.ts", FF, sF().ScriptTarget.Latest, !0, sF().ScriptKind.TS) : sF().createSourceFile("worldCode.js", FF, sF().ScriptTarget.Latest, !0, sF().ScriptKind.JS)
+     return Ms ? as().createSourceFile("worldCode.ts", ss, as().ScriptTarget.Latest, !0, as().ScriptKind.TS) : as().createSourceFile("worldCode.js", ss, as().ScriptTarget.Latest, !0, as().ScriptKind.JS)
```

#### 1231. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10735` → after: `L10736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10736) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10735)

```diff
-     const cF = sF().createSourceFile("worldCode.js", FF, sF().ScriptTarget.Latest, !1, sF().ScriptKind.JS),
+     const Ms = as().createSourceFile("worldCode.js", ss, as().ScriptTarget.Latest, !1, as().ScriptKind.JS),
```

#### 1232. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10740-L10741` → after: `L10741-L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10741-L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10741-L10742) · [Before (L10740-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10740-L10741)

```diff
-           if (sF().isFunctionDeclaration(FF)) return null !== (cF = null === (IF = FF.name) || void 0 === IF ? void 0 : IF.text) && void 0 !== cF ? cF : null;
-           if (sF().isVariableStatement(FF) && 1 === FF.declarationList.declarations.length) {
+           if (as().isFunctionDeclaration(ss)) return null !== (Ms = null === (qs = ss.name) || void 0 === qs ? void 0 : qs.text) && void 0 !== Ms ? Ms : null;
+           if (as().isVariableStatement(ss) && 1 === ss.declarationList.declarations.length) {
```

#### 1233. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10743` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10744) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10743)

```diff
-             return sF().isIdentifier(cF.name) && cF.initializer && uF(cF.initializer) ? cF.name.text : null
+             return as().isIdentifier(Ms.name) && Ms.initializer && bs(Ms.initializer) ? Ms.name.text : null
```

#### 1234. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10745` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10746) · [Before (L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10745)

```diff
-           if (sF().isExpressionStatement(FF) && sF().isBinaryExpression(FF.expression) && FF.expression.operatorToken.kind === sF().SyntaxKind.EqualsToken && uF(FF.expression.right)) {
+           if (as().isExpressionStatement(ss) && as().isBinaryExpression(ss.expression) && ss.expression.operatorToken.kind === as().SyntaxKind.EqualsToken && bs(ss.expression.right)) {
```

#### 1235. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10747` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10748) · [Before (L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10747)

```diff
-             return sF().isIdentifier(cF) ? cF.text : sF().isPropertyAccessExpression(cF) ? cF.name.text : null
+             return as().isIdentifier(Ms) ? Ms.text : as().isPropertyAccessExpression(Ms) ? Ms.name.text : null
```

#### 1236. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10760` → after: `L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10761) · [Before (L10760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10760)

```diff
-             isDeclaration: sF().isFunctionDeclaration(AF)
+             isDeclaration: as().isFunctionDeclaration(Ys)
```

#### 1237. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10763` → after: `L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10764) · [Before (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10763)

```diff
-         sF().forEachChild(AF, (FF => {
+         as().forEachChild(Ys, (ss => {
```

#### 1238. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10767` → after: `L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10768) · [Before (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10767)

```diff
-     for (const sF of cF.statements) KF(sF, !0);
+     for (const as of Ms.statements) Ps(as, !0);
```

#### 1239. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10785-L10786` → after: `L10786-L10787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10786-L10787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10786-L10787) · [Before (L10785-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10785-L10786)

```diff
-       sF = KF.filter((FF => !FF.isProperty)),
-       AF = sF.length > 0 ? sF : KF,
+       as = Ps.filter((ss => !ss.isProperty)),
+       Ys = as.length > 0 ? as : Ps,
```

#### 1240. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10789` → after: `L10790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10790) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10789)

```diff
-     return null !== (IF = null !== iF && void 0 !== iF ? iF : uF[0]) && void 0 !== IF ? IF : AF[0]
+     return null !== (qs = null !== gs && void 0 !== gs ? gs : bs[0]) && void 0 !== qs ? qs : Ys[0]
```

#### 1241. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10793` → after: `L10794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10794) · [Before (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10793)

```diff
-     return "" === FF.trim() ? `${cF.trim()}\n` : `${FF.replace(/\s*$/,"")}\n\n${cF.trim()}\n`
+     return "" === ss.trim() ? `${Ms.trim()}\n` : `${ss.replace(/\s*$/,"")}\n\n${Ms.trim()}\n`
```

#### 1242. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10798-L10800` → after: `L10799-L10801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10799-L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10799-L10801) · [Before (L10798-L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10798-L10800)

```diff
-       sF = QF(IF),
-       AF = VF(KF.functions, cF, sF);
-     return AF ? tF(FF, KF, AF, sF, IF) : BF(FF, IF)
+       as = os(qs),
+       Ys = Gs(Ps.functions, Ms, as);
+     return Ys ? Zs(ss, Ps, Ys, as, qs) : is(ss, qs)
```

#### 1243. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10808-L10809` → after: `L10809-L10810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10809-L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10809-L10810) · [Before (L10808-L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10808-L10809)

```diff
-     var KF, sF;
-     const AF = null !== (KF = IF.find((FF => FF.topLevel && !FF.isProperty))) && void 0 !== KF ? KF : IF.find((FF => FF.topLevel)),
+     var Ps, as;
+     const Ys = null !== (Ps = qs.find((ss => ss.topLevel && !ss.isProperty))) && void 0 !== Ps ? Ps : qs.find((ss => ss.topLevel)),
```

#### 1244. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10812` → after: `L10813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10813) · [Before (L10812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10812)

```diff
-     return null !== (sF = void 0 !== iF && !IF.some((FF => FF.topLevel && FF.name === uF)) ? iF : zF(FF, uF)) && void 0 !== sF ? sF : iF
+     return null !== (as = void 0 !== gs && !qs.some((ss => ss.topLevel && ss.name === bs)) ? gs : Os(ss, bs)) && void 0 !== as ? as : gs
```

#### 1245. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10815` → after: `L10816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10816) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10815)

```diff
-   function tF(FF, cF, IF, KF, sF) {
+   function Zs(ss, Ms, qs, Ps, as) {
```

#### 1246. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10822-L10823` → after: `L10823-L10824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10823-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10823-L10824) · [Before (L10822-L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10822-L10823)

```diff
-     const oF = /^\s*(?:\/\/|\/\*)/.test(sF) ? IF.commentFrom : IF.from;
-     return FF.slice(0, oF) + (0, AF.p)(FF.slice(oF, IF.to), sF.trim(), (0, AF.i)(FF.slice(IF.to))) + FF.slice(IF.to)
+     const Fs = /^\s*(?:\/\/|\/\*)/.test(as) ? qs.commentFrom : qs.from;
+     return ss.slice(0, Fs) + (0, Ys.s)(ss.slice(Fs, qs.to), as.trim(), (0, Ys.p)(ss.slice(qs.to))) + ss.slice(qs.to)
```

#### 1247. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10836-L10837` → after: `L10837-L10838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10837-L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10837-L10838) · [Before (L10836-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10836-L10837)

```diff
-     return bF && QF ? tF(FF, iF, null !== BF && void 0 !== BF ? BF : bF, oF.functions, AF) : function(FF, cF, IF, KF, AF) {
-       const uF = sF().createSourceFile("worldCode.js", FF, sF().ScriptTarget.Latest, !0, sF().ScriptKind.JS),
+     return vs && os ? Zs(ss, gs, null !== is && void 0 !== is ? is : vs, Fs.functions, Ys) : function(ss, Ms, qs, Ps, Ys) {
+       const bs = as().createSourceFile("worldCode.js", ss, as().ScriptTarget.Latest, !0, as().ScriptKind.JS),
```

#### 1248. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10839-L10840` → after: `L10840-L10841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10840-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10840-L10841) · [Before (L10839-L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10839-L10840)

```diff
-           const sF = KF.getStart(uF);
-           return pF(FF, sF) <= cF && IF < KF.getEnd() && !FF.slice(sF, IF).includes("\n")
+           const as = Ps.getStart(bs);
+           return Qs(ss, as) <= Ms && qs < Ps.getEnd() && !ss.slice(as, qs).includes("\n")
```

#### 1249. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10842` → after: `L10843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10843) · [Before (L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10842)

```diff
-         bF = sF().createSourceFile("replace.js", AF.trim(), sF().ScriptTarget.Latest, !0, sF().ScriptKind.JS),
+         vs = as().createSourceFile("replace.js", Ys.trim(), as().ScriptTarget.Latest, !0, as().ScriptKind.JS),
```

#### 1250. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10853` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10854) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10853)

```diff
-     return 0 === IF || "\n" === FF[IF - 1] ? IF : cF
+     return 0 === qs || "\n" === ss[qs - 1] ? qs : Ms
```

#### 1251. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10858-L10860` → after: `L10859-L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10859-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10859-L10861) · [Before (L10858-L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10858-L10860)

```diff
-     if ("" !== FF.trim() && ("top" === KF || "start" === KF)) return `${IF.trim()}\n\n${FF.replace(/^\s+/,"")}`;
-     const sF = "end" === KF ? void 0 : zF(QF(FF), YF(cF));
-     return sF ? `${FF.slice(0,sF.to)}\n\n${IF.trim()}${FF.slice(sF.to)}` : BF(FF, IF)
+     if ("" !== ss.trim() && ("top" === Ps || "start" === Ps)) return `${qs.trim()}\n\n${ss.replace(/^\s+/,"")}`;
+     const as = "end" === Ps ? void 0 : Os(os(ss), Bs(Ms));
+     return as ? `${ss.slice(0,as.to)}\n\n${qs.trim()}${ss.slice(as.to)}` : is(ss, qs)
```

#### 1252. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10866` → after: `L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10867) · [Before (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10866)

```diff
- }, 56160: (FF, cF, IF) => {
+ }, 56267: (ss, Ms, qs) => {
```

#### 1253. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10879` → after: `L10880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10880) · [Before (L10879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10879)

```diff
-   function sF(FF) {
+   function as(ss) {
```

#### 1254. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10887-L10888` → after: `L10886-L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10886-L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10886-L10889) · [Before (L10887-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10887-L10888)

```diff
-     l: () => rF,
-     p: () => GF
+     m: () => vs,
+     p: () => ds,
+     r: () => zs,
+     s: () => Xs
```

#### 1255. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10893` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10894) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10893)

```diff
-     return sF(FF).replace(AF, "$1$2:")
+     return as(ss).replace(Ys, "$1$2:")
```

#### 1256. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10899-L10900` → after: `L10900-L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10900-L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10900-L10901) · [Before (L10899-L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10899-L10900)

```diff
-     for (let sF = 0; sF + cF.length <= FF.length; sF++) {
-       if (cF.every(((cF, KF) => IF(FF[sF + KF].text) === cF))) {
+     for (let as = 0; as + Ms.length <= ss.length; as++) {
+       if (Ms.every(((Ms, Ps) => qs(ss[as + Ps].text) === Ms))) {
```

#### 1257. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10905` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10906) · [Before (L10905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10905)

```diff
-         const IF = FF[sF + cF.length - 1];
+         const qs = ss[as + Ms.length - 1];
```

#### 1258. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10907` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10908) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10907)

```diff
-           from: FF[sF].from,
+           from: ss[as].from,
```

#### 1259. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10945` → after: `L10946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10946) · [Before (L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10945)

```diff
-       const IF = /\w/.test(cF[0]) && /\w/.test(null !== (YF = FF[QF - 1]) && void 0 !== YF ? YF : "") || /\w/.test(null !== (zF = cF.at(-1)) && void 0 !== zF ? zF : "") && /\w/.test(null !== (BF = FF[QF + cF.length]) && void 0 !== BF ? BF : "");
+       const qs = /\w/.test(Ms[0]) && /\w/.test(null !== (Bs = ss[os - 1]) && void 0 !== Bs ? Bs : "") || /\w/.test(null !== (Os = Ms.at(-1)) && void 0 !== Os ? Os : "") && /\w/.test(null !== (is = ss[os + Ms.length]) && void 0 !== is ? is : "");
```

#### 1260. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10952` → after: `L10953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10953) · [Before (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10952)

```diff
-     const JF = bF.filter((FF => "" !== sF(FF.text))),
+     const Ds = vs.filter((ss => "" !== as(ss.text))),
```

#### 1261. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10954-L10956` → after: `L10955-L10957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10955-L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10955-L10957) · [Before (L10954-L10956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10954-L10956)

```diff
-       VF = FF => iF(JF, SF.map(FF).filter(Boolean), sF),
-       tF = null !== (IF = VF(sF)) && void 0 !== IF ? IF : (() => {
-         const FF = SF.flatMap((FF => Array.from(sF(FF).matchAll(AF), (FF => `"${FF[2]}":`))));
+       Gs = ss => gs(Ds, ts.map(ss).filter(Boolean), as),
+       Zs = null !== (qs = Gs(as)) && void 0 !== qs ? qs : (() => {
+         const ss = ts.flatMap((ss => Array.from(as(ss).matchAll(Ys), (ss => `"${ss[2]}":`))));
```

#### 1262. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10958` → after: `L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10959) · [Before (L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10958)

```diff
-           const IF = sF(cF.text).replace(/\\+"/g, '"');
+           const qs = as(Ms.text).replace(/\\+"/g, '"');
```

#### 1263. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10971` → after: `L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10972) · [Before (L10971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10971)

```diff
-     return null !== (cF = null === (IF = /^[ \t]*/.exec(FF)) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : ""
+     return null !== (Ms = null === (qs = /^[ \t]*/.exec(ss)) || void 0 === qs ? void 0 : qs[0]) && void 0 !== Ms ? Ms : ""
```

#### 1264. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10976` → after: `L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10977) · [Before (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10976)

```diff
-     const sF = FF.slice(cF.from, cF.to).split("\n").filter((FF => "" !== FF.trim())),
+     const as = ss.slice(Ms.from, Ms.to).split("\n").filter((ss => "" !== ss.trim())),
```

#### 1265. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10978-L10979` → after: `L10979-L10980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10979-L10980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10979-L10980) · [Before (L10978-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10978-L10979)

```diff
-     if (0 === sF.length || 0 === AF.length) return KF;
-     const uF = oF(sF[0]),
+     if (0 === as.length || 0 === Ys.length) return Ps;
+     const bs = Fs(as[0]),
```

#### 1266. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10982` → after: `L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10983) · [Before (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10982)

```diff
-     const bF = AF.length > 1 && AF.length === sF.length && AF.slice(1).every(((FF, cF) => oF(FF) === oF(sF[cF + 1]))),
+     const vs = Ys.length > 1 && Ys.length === as.length && Ys.slice(1).every(((ss, Ms) => Fs(ss) === Fs(as[Ms + 1]))),
```

#### 1267. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L10989-L10990` → after: `L10990-L10991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L10990-L10991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L10990-L10991) · [Before (L10989-L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L10989-L10990)

```diff
-       const sF = kF;
-       return (null !== (IF = null === (KF = FF.replace(/\\`/g, "").match(/`/g)) || void 0 === KF ? void 0 : KF.length) && void 0 !== IF ? IF : 0) % 2 === 1 && (kF = !kF), sF || bF && cF !== GF ? FF : function(FF, cF, IF) {
+       const as = ds;
+       return (null !== (qs = null === (Ps = ss.replace(/\\`/g, "").match(/`/g)) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== qs ? qs : 0) % 2 === 1 && (ds = !ds), as || vs && Ms !== Xs ? ss : function(ss, Ms, qs) {
```

#### 1268. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11006` → after: `L11007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11007) · [Before (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11006)

```diff
-     const sF = cF.split("\n");
+     const as = Ms.split("\n");
```

#### 1269. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11008` → after: `L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11009) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11008)

```diff
-     const uF = sF.map(((FF, cF) => {
+     const bs = as.map(((ss, Ms) => {
```

#### 1270. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11011` → after: `L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11012) · [Before (L11011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11011)

```diff
-       (null !== (uF = null === (iF = FF.replace(/\\`/g, "").match(/`/g)) || void 0 === iF ? void 0 : iF.length) && void 0 !== uF ? uF : 0) % 2 === 1 && (AF = !AF);
+       (null !== (bs = null === (gs = ss.replace(/\\`/g, "").match(/`/g)) || void 0 === gs ? void 0 : gs.length) && void 0 !== bs ? bs : 0) % 2 === 1 && (Ys = !Ys);
```

#### 1271. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11015-L11016` → after: `L11016-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11016-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11016-L11017) · [Before (L11015-L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11015-L11016)

```diff
-       const kF = null !== (bF = sF.slice(cF + 1).find((FF => "" !== FF.trim()))) && void 0 !== bF ? bF : IF;
-       return /^(?:[([`+-]|\/(?![/*]))/.test(kF.trim()) ? FF : FF.slice(0, FF.length - FF.trimStart().length) + GF
+       const ds = null !== (vs = as.slice(Ms + 1).find((ss => "" !== ss.trim()))) && void 0 !== vs ? vs : qs;
+       return /^(?:[([`+-]|\/(?![/*]))/.test(ds.trim()) ? ss : ss.slice(0, ss.length - ss.trimStart().length) + Xs
```

#### 1272. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11018` → after: `L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11019) · [Before (L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11018)

```diff
-     return uF.trim() === FF.trim() && cF.trim() !== FF.trim() ? cF : uF
+     return bs.trim() === ss.trim() && Ms.trim() !== ss.trim() ? Ms : bs
```

#### 1273. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11023` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11024) · [Before (L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11023)

```diff
-     return null !== (cF = FF.split("\n").find((FF => "" !== FF.trim()))) && void 0 !== cF ? cF : ""
+     return null !== (Ms = ss.split("\n").find((ss => "" !== ss.trim()))) && void 0 !== Ms ? Ms : ""
```

#### 1274. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11030` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11031) · [Before (L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11030)

```diff
-       IF.set(uF, (null !== (KF = IF.get(uF)) && void 0 !== KF ? KF : 0) + 1)
+       qs.set(bs, (null !== (Ps = qs.get(bs)) && void 0 !== Ps ? Ps : 0) + 1)
```

#### 1275. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11032` → after: `L11033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11033) · [Before (L11032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11032)

```diff
-     let sF = 0;
+     let as = 0;
```

#### 1276. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11035-L11036` → after: `L11036-L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11036-L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11036-L11037) · [Before (L11035-L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11035-L11036)

```diff
-       const FF = null !== (AF = IF.get(uF)) && void 0 !== AF ? AF : 0;
-       FF > 0 && (IF.set(uF, FF - 1), sF++)
+       const ss = null !== (Ys = qs.get(bs)) && void 0 !== Ys ? Ys : 0;
+       ss > 0 && (qs.set(bs, ss - 1), as++)
```

#### 1277. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11038` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11039) · [Before (L11038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11038)

```diff
-     return sF
+     return as
```

#### 1278. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11052-L11053` → after: `L11053-L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11053-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11053-L11054) · [Before (L11052-L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11052-L11053)

```diff
-     const IF = cF.split("\n").map(sF).filter(Boolean),
-       AF = KF(FF).filter((FF => "" !== sF(FF.text)));
+     const qs = Ms.split("\n").map(as).filter(Boolean),
+       Ys = Ps(ss).filter((ss => "" !== as(ss.text)));
```

#### 1279. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11057` → after: `L11058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11058) · [Before (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11057)

```diff
-       bF = AF.map((FF => YF(sF(FF.text))));
+       vs = Ys.map((ss => Bs(as(ss.text))));
```

#### 1280. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11076` → after: `L11077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11077) · [Before (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11076)

```diff
- }, 56174: (FF, cF, IF) => {
+ }, 56286: (ss, Ms, qs) => {
```

#### 1281. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11079-L11083` → after: `L11080-L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11080-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11080-L11084) · [Before (L11079-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11079-L11083)

```diff
-     c: () => QF,
-     d: () => YF,
-     h: () => BF,
-     k: () => SF,
-     n: () => KF.o
+     f: () => os,
+     j: () => Bs,
+     n: () => is,
+     o: () => ts,
+     p: () => Ps.m
```

#### 1282. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11085-L11087` → after: `L11086-L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11086-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11086-L11088) · [Before (L11085-L11087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11085-L11087)

```diff
-   var KF = IF(56176),
-     sF = IF(56183),
-     AF = IF(56170);
+   var Ps = qs(56291),
+     as = qs(56297),
+     Ys = qs(56283);
```

#### 1283. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11120` → after: `L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11121) · [Before (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11120)

```diff
-     return (0, AF.e)(FF.name).inputSchema.required.every((cF => void 0 !== FF.args[cF]))
+     return (0, Ys.b)(ss.name).inputSchema.required.every((Ms => void 0 !== ss.args[Ms]))
```

#### 1284. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11124-L11126` → after: `L11125-L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11125-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11125-L11127) · [Before (L11124-L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11124-L11126)

```diff
-     const IF = (0, KF.n)(FF),
-       sF = (0, KF.f)(cF);
-     return null === IF || null === sF ? null : {
+     const qs = (0, Ps.k)(ss),
+       as = (0, Ps.d)(Ms);
+     return null === qs || null === as ? null : {
```

#### 1285. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11128` → after: `L11129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11129) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11128)

```diff
-       args: sF
+       args: as
```

#### 1286. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11134` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11135) · [Before (L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11134)

```diff
-     for (const AF of (0, sF.h)(cF)) IF.push(...AF((0, KF.b)(FF, IF)));
+     for (const Ys of (0, as.h)(Ms)) qs.push(...Ys((0, Ps.c)(ss, qs)));
```

#### 1287. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11152-L11153` → after: `L11153-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11153-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11153-L11154) · [Before (L11152-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11152-L11153)

```diff
-       var sF, uF, iF;
-       if ("export_game" !== bF.name && "switch_to_world_code" !== bF.name && !(0, AF.i)(bF.name) && !FF) KF.set(`${bF.name} ${null!==(sF=bF.args.path)&&void 0!==sF?sF:""} ${null!==(uF=bF.args.search)&&void 0!==uF?uF:""} ${null!==(iF=bF.args.name)&&void 0!==iF?iF:""}`, bF.source)
+       var as, bs, gs;
+       if ("export_game" !== vs.name && "switch_to_world_code" !== vs.name && !(0, Ys.e)(vs.name) && !ss) Ps.set(`${vs.name} ${null!==(as=vs.args.path)&&void 0!==as?as:""} ${null!==(bs=vs.args.search)&&void 0!==bs?bs:""} ${null!==(gs=vs.args.name)&&void 0!==gs?gs:""}`, vs.source)
```

#### 1288. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11164` → after: `L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11165) · [Before (L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11164)

```diff
-         const sF = cF[KF],
+         const as = Ms[Ps],
```

#### 1289. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11166-L11167` → after: `L11167-L11168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11167-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11167-L11168) · [Before (L11166-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11166-L11167)

```diff
-         void 0 !== AF && "```" === AF[0] ? (GF.test(FF.slice(sF.index + sF[0].length, AF.index)) && IF.push({
-           from: sF.index,
+         void 0 !== Ys && "```" === Ys[0] ? (Xs.test(ss.slice(as.index + as[0].length, Ys.index)) && qs.push({
+           from: as.index,
```

#### 1290. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11170-L11171` → after: `L11171-L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11171-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11171-L11172) · [Before (L11170-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11170-L11171)

```diff
-           from: sF.index,
-           to: sF.index + sF[0].length
+           from: as.index,
+           to: as.index + as[0].length
```

#### 1291. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11174` → after: `L11175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11175) · [Before (L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11174)

```diff
-       let sF = FF;
+       let as = ss;
```

#### 1292. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11179-L11180` → after: `L11180-L11181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11180-L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11180-L11181) · [Before (L11179-L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11179-L11180)

```diff
-         of IF.reverse()) sF = sF.slice(0, AF) + sF.slice(uF);
-       return sF
+         of qs.reverse()) as = as.slice(0, Ys) + as.slice(bs);
+       return as
```

#### 1293. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11183` → after: `L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11184) · [Before (L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11183)

```diff
- }, 56217: (FF, cF, IF) => {
+ }, 56327: (ss, Ms, qs) => {
```

#### 1294. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11782` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11783) · [Before (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11782)

```diff
- }, 56197: (FF, cF, IF) => {
+ }, 56309: (ss, Ms, qs) => {
```

#### 1295. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11784` → after: `L11785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11785) · [Before (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11784)

```diff
-     b: () => RF,
+     e: () => Us,
```

#### 1296. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11787-L11791` → after: `L11788-L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11788-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11788-L11792) · [Before (L11787-L11791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11787-L11791)

```diff
-     l: () => oF,
-     p: () => JF,
-     r: () => TF,
-     t: () => dF,
-     w: () => PF
+     i: () => Fs,
+     j: () => Ds,
+     m: () => xs,
+     q: () => Ls,
+     s: () => ks
```

#### 1297. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11793-L11794` → after: `L11794-L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11794-L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11794-L11795) · [Before (L11793-L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11793-L11794)

```diff
-   var KF = IF(56054),
-     sF = IF.n(KF),
+   var Ps = qs(56172),
+     as = qs.n(Ps),
```

#### 1298. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11803` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11804) · [Before (L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11803)

```diff
-         stopsWhen: FF => `${FF} !== undefined && ${FF} !== false`,
+         stopsWhen: ss => `${ss} !== undefined && ${ss} !== false`,
```

#### 1299. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11807` → after: `L11808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11808) · [Before (L11807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11807)

```diff
-         stopsWhen: FF => `${FF} === false || ${FF} === null`,
+         stopsWhen: ss => `${ss} === false || ${ss} === null`,
```

#### 1300. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11811` → after: `L11812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11812) · [Before (L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11811)

```diff
-         stopsWhen: FF => `${FF} === "preventDamage"`,
+         stopsWhen: ss => `${ss} === "preventDamage"`,
```

#### 1301. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11818` → after: `L11819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11819) · [Before (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11818)

```diff
-     const IF = sF().createSourceFile("worldCode.js", FF, sF().ScriptTarget.Latest, !0, sF().ScriptKind.JS),
+     const qs = as().createSourceFile("worldCode.js", ss, as().ScriptTarget.Latest, !0, as().ScriptKind.JS),
```

#### 1302. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11824` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11825) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11824)

```diff
-       hasErrors: (null !== (cF = null === KF || void 0 === KF ? void 0 : KF.length) && void 0 !== cF ? cF : 0) > 0
+       hasErrors: (null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Ms ? Ms : 0) > 0
```

#### 1303. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11829` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11830) · [Before (L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11829)

```diff
-     return void 0 !== FF && (sF().isFunctionExpression(FF) || sF().isArrowFunction(FF))
+     return void 0 !== ss && (as().isFunctionExpression(ss) || as().isArrowFunction(ss))
```

#### 1304. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11833-L11834` → after: `L11834-L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11834-L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11834-L11835) · [Before (L11833-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11833-L11834)

```diff
-     if (sF().isFunctionDeclaration(FF) && FF.name) return {
-       fG: FF,
+     if (as().isFunctionDeclaration(ss) && ss.name) return {
+       jz: ss,
```

#### 1305. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11837` → after: `L11838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11838) · [Before (L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11837)

```diff
-     if (sF().isVariableStatement(FF) && 1 === FF.declarationList.declarations.length) {
+     if (as().isVariableStatement(ss) && 1 === ss.declarationList.declarations.length) {
```

#### 1306. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11840-L11841` → after: `L11841-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11841-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11841-L11842) · [Before (L11840-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11840-L11841)

```diff
-       if (sF().isIdentifier(cF.name) && rF(IF)) return {
-         fG: IF,
+       if (as().isIdentifier(Ms.name) && zs(qs)) return {
+         jz: qs,
```

#### 1307. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11848` → after: `L11849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11849) · [Before (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11848)

```diff
-       fG: IF,
+       jz: qs,
```

#### 1308. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11854` → after: `L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11855) · [Before (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11854)

```diff
-     return sF().isParenthesizedExpression(FF) ? kF(FF.expression) : FF
+     return as().isParenthesizedExpression(ss) ? ds(ss.expression) : ss
```

#### 1309. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11858` → after: `L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11859) · [Before (L11858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11858)

```diff
-     return sF().isExpressionStatement(FF) && sF().isBinaryExpression(FF.expression) && FF.expression.operatorToken.kind === sF().SyntaxKind.EqualsToken && sF().isIdentifier(FF.expression.left) ? {
+     return as().isExpressionStatement(ss) && as().isBinaryExpression(ss.expression) && ss.expression.operatorToken.kind === as().SyntaxKind.EqualsToken && as().isIdentifier(ss.expression.left) ? {
```

#### 1310. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11865` → after: `L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11866) · [Before (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11865)

```diff
-     return sF().isIdentifier(FF) ? [FF.text] : FF.elements.flatMap((FF => sF().isOmittedExpression(FF) ? [] : YF(FF.name)))
+     return as().isIdentifier(ss) ? [ss.text] : ss.elements.flatMap((ss => as().isOmittedExpression(ss) ? [] : Bs(ss.name)))
```

#### 1311. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11869-L11871` → after: `L11870-L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11870-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11870-L11872) · [Before (L11869-L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11869-L11871)

```diff
-     if (!sF().isVariableStatement(FF)) return null;
-     const cF = FF.declarationList.declarations.find((FF => sF().isIdentifier(FF.name) && "CONFIG" === FF.name.text));
-     return null !== cF && void 0 !== cF && cF.initializer && sF().isObjectLiteralExpression(cF.initializer) ? cF.initializer : null
+     if (!as().isVariableStatement(ss)) return null;
+     const Ms = ss.declarationList.declarations.find((ss => as().isIdentifier(ss.name) && "CONFIG" === ss.name.text));
+     return null !== Ms && void 0 !== Ms && Ms.initializer && as().isObjectLiteralExpression(Ms.initializer) ? Ms.initializer : null
```

#### 1312. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11879` → after: `L11880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11880) · [Before (L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11879)

```diff
-           for (const uF of (null !== (AF = sF().getLeadingCommentRanges(FF, IF.getFullStart())) && void 0 !== AF ? AF : []).reverse()) {
+           for (const bs of (null !== (Ys = as().getLeadingCommentRanges(ss, qs.getFullStart())) && void 0 !== Ys ? Ys : []).reverse()) {
```

#### 1313. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11897` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11898) · [Before (L11897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11897)

```diff
-       const bF = sF().isVariableStatement(IF) ? IF.declarationList.declarations.flatMap((FF => YF(FF.name))) : [];
+       const vs = as().isVariableStatement(qs) ? qs.declarationList.declarations.flatMap((ss => Bs(ss.name))) : [];
```

#### 1314. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11907` → after: `L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11908) · [Before (L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11907)

```diff
-       if (sF().isVariableStatement(IF)) return {
+       if (as().isVariableStatement(qs)) return {
```

#### 1315. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11914` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11915) · [Before (L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11914)

```diff
-       if (sF().isClassDeclaration(IF) && IF.name) return {
+       if (as().isClassDeclaration(qs) && qs.name) return {
```

#### 1316. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11933` → after: `L11934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11934) · [Before (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11933)

```diff
-     if (!sF().isPropertyAssignment(FF) && !sF().isShorthandPropertyAssignment(FF)) return null;
+     if (!as().isPropertyAssignment(ss) && !as().isShorthandPropertyAssignment(ss)) return null;
```

#### 1317. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11935` → after: `L11936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11936) · [Before (L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11935)

```diff
-     return sF().isIdentifier(cF) || sF().isStringLiteral(cF) ? cF.text : null
+     return as().isIdentifier(Ms) || as().isStringLiteral(Ms) ? Ms.text : null
```

#### 1318. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11944-L11945` → after: `L11945-L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11945-L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11945-L11946) · [Before (L11944-L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11944-L11945)

```diff
-     const sF = FF.slice(SF(FF, cF), cF);
-     return /^\s*$/.test(sF) ? sF : `${null!==(IF=null===(KF=/^\s*/.exec(sF))||void 0===KF?void 0:KF[0])&&void 0!==IF?IF:""}\t`
+     const as = ss.slice(ts(ss, Ms), Ms);
+     return /^\s*$/.test(as) ? as : `${null!==(qs=null===(Ps=/^\s*/.exec(as))||void 0===Ps?void 0:Ps[0])&&void 0!==qs?qs:""}\t`
```

#### 1319. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11953-L11955` → after: `L11954-L11956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11954-L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11954-L11956) · [Before (L11953-L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11953-L11955)

```diff
-       sF = KF.trim(),
-       AF = /^[\w$"']+\s*:/.test(sF) && "" === FF.slice(SF(FF, cF.getStart(IF)), cF.getStart(IF)).trim() ? KF.replace(/^\s*/, "\t") : `\t${cF.getText(IF)},`;
-     return /,\s*(?:\/\/.*)?$/.test(AF) ? AF : AF.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
+       as = Ps.trim(),
+       Ys = /^[\w$"']+\s*:/.test(as) && "" === ss.slice(ts(ss, Ms.getStart(qs)), Ms.getStart(qs)).trim() ? Ps.replace(/^\s*/, "\t") : `\t${Ms.getText(qs)},`;
+     return /,\s*(?:\/\/.*)?$/.test(Ys) ? Ys : Ys.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
```

#### 1320. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11975-L11976` → after: `L11976-L11977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11976-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11976-L11977) · [Before (L11975-L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11975-L11976)

```diff
-       uF = AF.filter((FF => !sF().isFunctionDeclaration(FF.node) && function(FF, cF) {
-         return !sF().isVariableStatement(FF) || FF.declarationList.declarations.some((FF => void 0 !== FF.initializer && YF(FF.name).includes(cF)))
+       bs = Ys.filter((ss => !as().isFunctionDeclaration(ss.node) && function(ss, Ms) {
+         return !as().isVariableStatement(ss) || ss.declarationList.declarations.some((ss => void 0 !== ss.initializer && Bs(ss.name).includes(Ms)))
```

#### 1321. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11978` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11979) · [Before (L11978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11978)

```diff
-       iF = null !== (IF = uF[uF.length - 1]) && void 0 !== IF ? IF : AF[AF.length - 1];
+       gs = null !== (qs = bs[bs.length - 1]) && void 0 !== qs ? qs : Ys[Ys.length - 1];
```

#### 1322. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11981` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11982) · [Before (L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11981)

```diff
-     if (!bF || !sF().isIdentifier(bF)) return null;
+     if (!vs || !as().isIdentifier(vs)) return null;
```

#### 1323. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11985` → after: `L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11986) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11985)

```diff
-         return void 0 !== IF && sF().isIdentifier(IF) && IF.text === bF.text
+         return void 0 !== qs && as().isIdentifier(qs) && qs.text === vs.text
```

#### 1324. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11989` → after: `L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11990) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11989)

```diff
-     return 1 === oF.length ? kF : null
+     return 1 === Fs.length ? ds : null
```

#### 1325. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11993` → after: `L11994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR11994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L11994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L11994) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L11993)

```diff
-     return FF.parameters.map((FF => sF().isIdentifier(FF.name) ? FF.name.text : null))
+     return ss.parameters.map((ss => as().isIdentifier(ss.name) ? ss.name.text : null))
```

#### 1326. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12000` → after: `L12001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12001) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12000)

```diff
-       fG: kF
+       jz: ds
```

#### 1327. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12009` → after: `L12010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12010) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12009)

```diff
-         for (let KF = cF; JF.has(IF); KF++) IF = `${FF}${KF}`;
+         for (let Ps = Ms; Ds.has(qs); Ps++) qs = `${ss}${Ps}`;
```

#### 1328. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12013` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12014) · [Before (L12013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12013)

```diff
-     for (const [sF, iF] of uF.entries()) {
+     for (const [as, gs] of bs.entries()) {
```

#### 1329. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12015-L12017` → after: `L12016-L12018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12016-L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12016-L12018) · [Before (L12015-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12015-L12017)

```diff
-       const FF = zF[sF];
-       if (void 0 !== FF && null !== (pF = kF.parameters[sF]) && void 0 !== pF && pF.dotDotDotToken) {
-         BF.push(null === FF ? "undefined" : `...${FF}`);
+       const ss = Os[as];
+       if (void 0 !== ss && null !== (Qs = ds.parameters[as]) && void 0 !== Qs && Qs.dotDotDotToken) {
+         is.push(null === ss ? "undefined" : `...${ss}`);
```

#### 1330. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12021` → after: `L12022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12022) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12021)

```diff
-         BF.push(null !== FF && void 0 !== FF ? FF : "undefined");
+         is.push(null !== ss && void 0 !== ss ? ss : "undefined");
```

#### 1331. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12024` → after: `L12025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12025) · [Before (L12024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12024)

```diff
-       const cF = tF(iF, sF);
+       const Ms = Zs(gs, as);
```

#### 1332. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12028` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12029) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12028)

```diff
-       const FF = kF.getChildren(cF).find((FF => FF.kind === sF().SyntaxKind.CloseParenToken)),
+       const ss = ds.getChildren(Ms).find((ss => ss.kind === as().SyntaxKind.CloseParenToken)),
```

#### 1333. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12036` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12037) · [Before (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12036)

```diff
-           text: `(${[FF.getText(cF),...RF].join(", ")})`
+           text: `(${[ss.getText(Ms),...Us].join(", ")})`
```

#### 1334. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12043` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12044) · [Before (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12043)

```diff
-           text: `${FF}${RF.join(", ")}`
+           text: `${ss}${Us.join(", ")}`
```

#### 1335. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12047-L12048` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12048-L12049) · [Before (L12047-L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12047-L12048)

```diff
-     const MF = `${AF}(${BF.join(", ")})`,
-       DF = tF(`${fF(oF)}Result`, 2),
+     const Es = `${Ys}(${is.join(", ")})`,
+       Ss = Zs(`${Ws(Fs)}Result`, 2),
```

#### 1336. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12050` → after: `L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12051) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12050)

```diff
-       qF = iF.has(KF) ? [MF] : aF ? [`const ${DF} = ${MF}`, `if (${aF.stopsWhen(DF)}) return ${DF}`] : [`const ${DF} = ${MF}`],
+       Is = gs.has(Ps) ? [Es] : ns ? [`const ${Ss} = ${Es}`, `if (${ns.stopsWhen(Ss)}) return ${Ss}`] : [`const ${Ss} = ${Es}`],
```

#### 1337. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12052` → after: `L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12053) · [Before (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12052)

```diff
-     if (PF && sF().isBlock(QF)) {
+     if (ks && as().isBlock(os)) {
```

#### 1338. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12056-L12057` → after: `L12057-L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12057-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12057-L12058) · [Before (L12056-L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12056-L12057)

```diff
-             const FF = sF().isVariableStatement(KF) ? KF.declarationList.declarations[0] : void 0;
-             FF && sF().isIdentifier(FF.name) && FF.initializer && LF(FF.initializer, cF) && IF.add(FF.name.text)
+             const ss = as().isVariableStatement(Ps) ? Ps.declarationList.declarations[0] : void 0;
+             ss && as().isIdentifier(ss.name) && ss.initializer && ps(ss.initializer, Ms) && qs.add(ss.name.text)
```

#### 1339. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12062-L12063` → after: `L12063-L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12063-L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12063-L12064) · [Before (L12062-L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12062-L12063)

```diff
-           if (!sF().isFunctionLike(FF) && ! function(FF, cF, IF) {
-               if (!sF().isIfStatement(FF) || !sF().isReturnStatement(FF.thenStatement) || !FF.thenStatement.expression) return !1;
+           if (!as().isFunctionLike(ss) && ! function(ss, Ms, qs) {
+               if (!as().isIfStatement(ss) || !as().isReturnStatement(ss.thenStatement) || !ss.thenStatement.expression) return !1;
```

#### 1340. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12065` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12066) · [Before (L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12065)

```diff
-               return sF().isIdentifier(KF) && cF.has(KF.text) && FF.expression.getText(IF).startsWith(`${KF.text} `)
+               return as().isIdentifier(Ps) && Ms.has(Ps.text) && ss.expression.getText(qs).startsWith(`${Ps.text} `)
```

#### 1341. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12067` → after: `L12068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12068) · [Before (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12067)

```diff
-             if (sF().isReturnStatement(FF) && !FF.expression) YF.push({
+             if (as().isReturnStatement(ss) && !ss.expression) Bs.push({
```

#### 1342. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12070` → after: `L12071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12071) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12070)

```diff
-               text: `return ${DF}`
+               text: `return ${Ss}`
```

#### 1343. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12072` → after: `L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12073) · [Before (L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12072)

```diff
-             else if (sF().isReturnStatement(FF) && FF.expression) {
+             else if (as().isReturnStatement(ss) && ss.expression) {
```

#### 1344. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12077` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12078) · [Before (L12077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12077)

```diff
-                 text: `${KF.text} !== undefined ? ${KF.text} : ${DF}`
+                 text: `${Ps.text} !== undefined ? ${Ps.text} : ${Ss}`
```

#### 1345. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12080` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12081) · [Before (L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12080)

```diff
-             sF().forEachChild(FF, AF)
+             as().forEachChild(ss, Ys)
```

#### 1346. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12085` → after: `L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12086) · [Before (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12085)

```diff
-       if (!uF || !sF().isReturnStatement(uF) && !sF().isThrowStatement(uF)) {
+       if (!bs || !as().isReturnStatement(bs) && !as().isThrowStatement(bs)) {
```

#### 1347. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12087-L12089` → after: `L12088-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12088-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12088-L12090) · [Before (L12087-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12087-L12089)

```diff
-           KF = uF ? VF(FF, uF.getStart(cF)) : `${FF.slice(SF(FF,kF.getStart(cF)),kF.getStart(cF)).replace(/\S.*$/,"")}\t`,
-           sF = FF.slice(SF(FF, IF), IF),
-           AF = /^\s*$/.test(sF) ? `${KF}return ${DF}\n${sF}` : `\n${KF}return ${DF}\n`;
+           Ps = bs ? Gs(ss, bs.getStart(Ms)) : `${ss.slice(ts(ss,ds.getStart(Ms)),ds.getStart(Ms)).replace(/\S.*$/,"")}\t`,
+           as = ss.slice(ts(ss, qs), qs),
+           Ys = /^\s*$/.test(as) ? `${Ps}return ${Ss}\n${as}` : `\n${Ps}return ${Ss}\n`;
```

#### 1348. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12091` → after: `L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12092) · [Before (L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12091)

```diff
-           from: /^\s*$/.test(sF) ? SF(FF, IF) : IF,
+           from: /^\s*$/.test(as) ? ts(ss, qs) : qs,
```

#### 1349. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12097` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12098) · [Before (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12097)

```diff
-     const TF = sF().isBlock(QF) ? [...QF.statements] : [],
+     const xs = as().isBlock(os) ? [...os.statements] : [],
```

#### 1350. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12099` → after: `L12100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12100) · [Before (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12099)

```diff
-         return sF().isExpressionStatement(FF) && LF(FF.expression, cF)
+         return as().isExpressionStatement(ss) && ps(ss.expression, Ms)
```

#### 1351. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12105` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12106) · [Before (L12105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12105)

```diff
-       text: `\n${VF(FF,XF.getStart(cF))}${MF}`
+       text: `\n${Gs(ss,Ts.getStart(Ms))}${Es}`
```

#### 1352. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12107` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12108) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12107)

```diff
-     else if (sF().isBlock(QF)) {
+     else if (as().isBlock(os)) {
```

#### 1353. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12109-L12111` → after: `L12110-L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12110-L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12110-L12112) · [Before (L12109-L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12109-L12111)

```diff
-         KF = IF ? VF(FF, IF.getStart(cF)) : `${FF.slice(SF(FF,kF.getStart(cF)),kF.getStart(cF)).replace(/\S.*$/,"")}\t`,
-         sF = QF.getStart(cF) + 1,
-         AF = void 0 !== IF && !FF.slice(sF, IF.getStart(cF)).includes("\n");
+         Ps = qs ? Gs(ss, qs.getStart(Ms)) : `${ss.slice(ts(ss,ds.getStart(Ms)),ds.getStart(Ms)).replace(/\S.*$/,"")}\t`,
+         as = os.getStart(Ms) + 1,
+         Ys = void 0 !== qs && !ss.slice(as, qs.getStart(Ms)).includes("\n");
```

#### 1354. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12113-L12115` → after: `L12114-L12116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12114-L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12114-L12116) · [Before (L12113-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12113-L12115)

```diff
-         from: sF,
-         to: AF ? IF.getStart(cF) : sF,
-         text: `\n${qF.map((FF=>`${KF}${FF}`)).join("\n")}${IF?AF?`\n${KF}`:"":"\n"}`
+         from: as,
+         to: Ys ? qs.getStart(Ms) : as,
+         text: `\n${Is.map((ss=>`${Ps}${ss}`)).join("\n")}${qs?Ys?`\n${Ps}`:"":"\n"}`
```

#### 1355. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12120` → after: `L12121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12121) · [Before (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12120)

```diff
-         sF = PF ? [`const ${KF} = ${QF.getText(cF)}`, `return ${KF} !== undefined ? ${KF} : ${DF}`] : [`return ${QF.getText(cF)}`];
+         as = ks ? [`const ${Ps} = ${os.getText(Ms)}`, `return ${Ps} !== undefined ? ${Ps} : ${Ss}`] : [`return ${os.getText(Ms)}`];
```

#### 1356. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12124` → after: `L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12125) · [Before (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12124)

```diff
-         text: `{\n${[...qF,...sF].map((FF=>`${IF}\t${FF}`)).join("\n")}\n${IF}}`
+         text: `{\n${[...Is,...as].map((ss=>`${qs}\t${ss}`)).join("\n")}\n${qs}}`
```

#### 1357. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12131` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12132) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12131)

```diff
-     return sF().isCallExpression(FF) && sF().isIdentifier(FF.expression) && FF.expression.text.endsWith(pF(cF)) && FF.expression.text !== pF(cF)
+     return as().isCallExpression(ss) && as().isIdentifier(ss.expression) && ss.expression.text.endsWith(Qs(Ms)) && ss.expression.text !== Qs(Ms)
```

#### 1358. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12135` → after: `L12136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12136) · [Before (L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12135)

```diff
-     return sF().isIdentifier(FF) ? cF.has(FF.text) ? FF : null : sF().isConditionalExpression(FF) ? CF(FF.whenFalse, cF) : null
+     return as().isIdentifier(ss) ? Ms.has(ss.text) ? ss : null : as().isConditionalExpression(ss) ? Hs(ss.whenFalse, Ms) : null
```

#### 1359. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12141` → after: `L12142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12142) · [Before (L12141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12141)

```diff
-         sF().isIdentifier(FF) && cF.push(FF.text), sF().forEachChild(FF, IF)
+         as().isIdentifier(ss) && Ms.push(ss.text), as().forEachChild(ss, qs)
```

#### 1360. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12147-L12148` → after: `L12148-L12149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12148-L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12148-L12149) · [Before (L12147-L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12147-L12148)

```diff
-     var KF, sF;
-     return (0, AF.g)(null !== (KF = null === (sF = FF.body) || void 0 === sF ? void 0 : sF.getText(cF)) && void 0 !== KF ? KF : "", new RegExp(`${IF}\\s*\\(`), AF.l).length > 0
+     var Ps, as;
+     return (0, Ys.h)(null !== (Ps = null === (as = ss.body) || void 0 === as ? void 0 : as.getText(Ms)) && void 0 !== Ps ? Ps : "", new RegExp(`${qs}\\s*\\(`), Ys.l).length > 0
```

#### 1361. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12156` → after: `L12157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12157) · [Before (L12156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12156)

```diff
-     } = IF, bF = null !== (KF = IF.overrides) && void 0 !== KF ? KF : new Set;
+     } = qs, vs = null !== (Ps = qs.overrides) && void 0 !== Ps ? Ps : new Set;
```

#### 1362. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12158` → after: `L12159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12159) · [Before (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12158)

```diff
-       const FF = `${uF?`${uF}\n`:""}${cF.trim()}\n`,
+       const ss = `${bs?`${bs}\n`:""}${Ms.trim()}\n`,
```

#### 1363. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12164` → after: `L12165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12165) · [Before (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12164)

```diff
-       const sF = BF(FF, IF);
+       const as = is(ss, qs);
```

#### 1364. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12167` → after: `L12168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12168) · [Before (L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12167)

```diff
-         added: sF.flatMap((FF => "config" === FF.kind ? [] : FF.names)),
+         added: as.flatMap((ss => "config" === ss.kind ? [] : ss.names)),
```

#### 1365. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12169` → after: `L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12170) · [Before (L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12169)

```diff
-         settings: sF.flatMap((FF => {
+         settings: as.flatMap((ss => {
```

#### 1366. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12172` → after: `L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12173) · [Before (L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12172)

```diff
-           return (null !== (cF = null === IF || void 0 === IF ? void 0 : IF.properties) && void 0 !== cF ? cF : []).flatMap((FF => {
+           return (null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.properties) && void 0 !== Ms ? Ms : []).flatMap((ss => {
```

#### 1367. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12199-L12201` → after: `L12200-L12202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12200-L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12200-L12202) · [Before (L12199-L12201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12199-L12201)

```diff
-           for (const sF of IF.properties) {
-             const FF = JF(sF);
-             null !== FF && bF.set(FF, sF)
+           for (const as of qs.properties) {
+             const ss = Ds(as);
+             null !== ss && vs.set(ss, as)
```

#### 1368. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12212` → after: `L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12213) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12212)

```diff
-               if (iF.has(FF) && sF().isPropertyAssignment(IF) && sF().isPropertyAssignment(SF)) {
+               if (gs.has(ss) && as().isPropertyAssignment(qs) && as().isPropertyAssignment(ts)) {
```

#### 1369. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12231` → after: `L12232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12232) · [Before (L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12231)

```diff
-               return sF().isPropertyAssignment(FF) && void 0 !== IF ? `\t${FF.name.getText(cF)}: ${IF},` : `\t${FF.getText(cF)},`
+               return as().isPropertyAssignment(ss) && void 0 !== qs ? `\t${ss.name.getText(Ms)}: ${qs},` : `\t${ss.getText(Ms)},`
```

#### 1370. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12237` → after: `L12238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12238) · [Before (L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12237)

```diff
-                 text: `{\n${[...FF,...GF].join("\n")}\n}`
+                 text: `{\n${[...ss,...Xs].join("\n")}\n}`
```

#### 1371. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12252` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12253) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12252)

```diff
-             text: `${GF.join("\n")}\n`
+             text: `${Xs.join("\n")}\n`
```

#### 1372. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12266` → after: `L12267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12267) · [Before (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12266)

```diff
-             text: `${pF?",":""}\n${GF.join("\n")}\n`
+             text: `${Qs?",":""}\n${Xs.join("\n")}\n`
```

#### 1373. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12279` → after: `L12280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12280) · [Before (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12279)

```diff
-           sF = KF > 0 && "\n" !== FF[KF - 1] ? "\n" : "";
+           as = Ps > 0 && "\n" !== ss[Ps - 1] ? "\n" : "";
```

#### 1374. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12283` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12284) · [Before (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12283)

```diff
-           text: `${sF}${cF.slice(dF.from,dF.to)}\n\n`
+           text: `${as}${Ms.slice(Ls.from,Ls.to)}\n\n`
```

#### 1375. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12293-L12294` → after: `L12294-L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12294-L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12294-L12295) · [Before (L12293-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12293-L12294)

```diff
-           sF = void 0 !== KF && KF >= 0 && KF === IF - 1 && !/\n[^\S\n]*\n/.test(cF.slice(YF[KF].to, YF[IF].from)) ? "\n" : "\n\n";
-         xF.push(0 === xF.length ? FF : `${sF}${FF}`), yF.push(IF)
+           as = void 0 !== Ps && Ps >= 0 && Ps === qs - 1 && !/\n[^\S\n]*\n/.test(Ms.slice(Bs[Ps].to, Bs[qs].from)) ? "\n" : "\n\n";
+         Ks.push(0 === Ks.length ? ss : `${as}${ss}`), ls.push(qs)
```

#### 1376. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12296` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12297) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12296)

```diff
-     for (const [sF, oF] of YF.entries()) {
+     for (const [as, Fs] of Bs.entries()) {
```

#### 1377. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12307` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12308) · [Before (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12307)

```diff
-           LF.has(cF) || (lF(KF, sF), qF.push(cF), LF.add(cF));
+           ps.has(Ms) || (As(Ps, as), Is.push(Ms), ps.add(Ms));
```

#### 1378. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12310` → after: `L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12311) · [Before (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12310)

```diff
-         const bF = `${fF(AF)}${pF(cF)}`,
+         const vs = `${Ws(Ys)}${Qs(Ms)}`,
```

#### 1379. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12316` → after: `L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12317) · [Before (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12316)

```diff
-           lF(KF.slice(0, FF) + bF + KF.slice(cF), sF), qF.push(bF), LF.add(bF)
+           As(Ps.slice(0, ss) + vs + Ps.slice(Ms), as), Is.push(vs), ps.add(vs)
```

#### 1380. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12318` → after: `L12319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12319) · [Before (L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12318)

```diff
-         const zF = eF(YF.fG).map(((FF, cF) => null !== FF && void 0 !== FF ? FF : `arg${cF}`));
+         const Os = cs(Bs.jz).map(((ss, Ms) => null !== ss && void 0 !== ss ? ss : `arg${Ms}`));
```

#### 1381. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12320-L12322` → after: `L12321-L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12321-L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12321-L12323) · [Before (L12320-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12320-L12322)

```diff
-           const FF = `${bF}(${zF.join(", ")})`,
-             IF = `${fF(AF)}Result`;
-           lF(`function ${cF}(${zF.join(", ")}) {\n\t${iF.has(cF)?FF:`const ${IF} = ${FF}\n\treturn ${IF}`}\n}`, -1), qF.push(cF), LF.add(cF);
+           const ss = `${vs}(${Os.join(", ")})`,
+             qs = `${Ws(Ys)}Result`;
+           As(`function ${Ms}(${Os.join(", ")}) {\n\t${gs.has(Ms)?ss:`const ${qs} = ${ss}\n\treturn ${qs}`}\n}`, -1), Is.push(Ms), ps.add(Ms);
```

#### 1382. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12325` → after: `L12326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12326) · [Before (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12325)

```diff
-         aF(uF.fG, rF.file, bF) || (CF.push(...DF(FF, rF.file, uF, cF, bF, zF, AF, !0 === IF.runsLast)), PF.push(cF));
+         ns(bs.jz, zs.file, vs) || (Hs.push(...Ss(ss, zs.file, bs, Ms, vs, Os, Ys, !0 === qs.runsLast)), ks.push(Ms));
```

#### 1383. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12330` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12331) · [Before (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12330)

```diff
-         lF(KF, sF), qF.push(...uF);
+         As(Ps, as), Is.push(...bs);
```

#### 1384. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12337` → after: `L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12338) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12337)

```diff
-       HF = `${""===FF?"":`${FF}\n\n`}${uF?`${uF}\n`:""}${xF.join("")}\n`
+       fs = `${""===ss?"":`${ss}\n\n`}${bs?`${bs}\n`:""}${Ks.join("")}\n`
```

#### 1385. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12358` → after: `L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12359) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12358)

```diff
-       sF().isCallExpression(FF) && sF().isIdentifier(FF.expression) && IF.add(FF.expression.text), sF().forEachChild(FF, KF)
+       as().isCallExpression(ss) && as().isIdentifier(ss.expression) && qs.add(ss.expression.text), as().forEachChild(ss, Ps)
```

#### 1386. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12366` → after: `L12367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12367) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12366)

```diff
- }, 56233: (FF, cF, IF) => {
+ }, 56341: (ss, Ms, qs) => {
```

#### 1387. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12371-L12373` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12374) · [Before (L12371-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12371-L12373)

```diff
-     k: () => kF,
-     o: () => GF,
-     r: () => oF
+     k: () => Fs
```

#### 1388. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12375-L12377` → after: `L12376-L12378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12376-L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12376-L12378) · [Before (L12375-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12375-L12377)

```diff
-   var KF = IF(56163),
-     sF = IF(56217),
-     AF = IF(56211);
+   var Ps = qs(56276),
+     as = qs(56327),
+     Ys = qs(56320);
```

#### 1389. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12392-L12396` → after: `L12393-L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12393-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12393-L12397) · [Before (L12392-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12392-L12396)

```diff
-     if ("all" === IF.list) return [...AF.L];
-     const sF = (0, AF.u)(FF, 4);
-     if (!(!bF(cF) && (iF.test(FF) || (0, KF.d)(FF)))) return sF;
-     const uF = AF.L.filter((FF => "game" === FF.kind && !sF.includes(FF)));
-     return [...sF, ...uF]
+     if ("all" === qs.list) return [...Ys.F];
+     const as = (0, Ys.n)(ss, 4);
+     if (!(!vs(Ms) && (gs.test(ss) || (0, Ps.b)(ss)))) return as;
+     const bs = Ys.F.filter((ss => "game" === ss.kind && !as.includes(ss)));
+     return [...as, ...bs]
```

#### 1390. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12400` → after: `L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12401) · [Before (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12400)

```diff
-     return "never" !== IF.offer && ("always" === IF.offer || ((0, AF.u)(FF, 1).length > 0 || (0, KF.d)(FF) || !bF(cF) && iF.test(FF)))
+     return "never" !== qs.offer && ("always" === qs.offer || ((0, Ys.n)(ss, 1).length > 0 || (0, Ps.b)(ss) || !vs(Ms) && gs.test(ss)))
```

#### 1391. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12404-L12407` → after: `L12405-L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12405-L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12405-L12408) · [Before (L12404-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12404-L12407)

```diff
-     const KF = cF ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...AF.B.keys()].join(", ")}).` : "";
-     if (0 === FF.length) return cF ? `## Prefabs (ready-made games)${KF}` : "";
-     const sF = IF && FF.includes(IF) ? `\nThis request fits ${IF.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,AF.k)(IF,!1)}` : "";
-     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${FF.map(AF.I).join("\n")}${sF}${KF}`
+     const Ps = Ms ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...Ys.v.keys()].join(", ")}).` : "";
+     if (0 === ss.length) return Ms ? `## Prefabs (ready-made games)${Ps}` : "";
+     const as = qs && ss.includes(qs) ? `\nThis request fits ${qs.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,Ys.g)(qs,!1)}` : "";
+     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${ss.map(Ys.C).join("\n")}${as}${Ps}`
```

#### 1392. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12411` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12412) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12411)

```diff
-     const cF = (0, AF.u)(FF, 1)[0];
+     const Ms = (0, Ys.n)(ss, 1)[0];
```

#### 1393. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12413-L12414` → after: `L12414-L12415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12414-L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12414-L12415) · [Before (L12413-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12413-L12414)

```diff
-     const IF = (0, AF.e)((0, AF.x)(cF)).text;
-     return `## Tested code for this kind of game (${cF.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${IF}\`\`\``
+     const qs = (0, Ys.d)((0, Ys.u)(Ms)).text;
+     return `## Tested code for this kind of game (${Ms.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${qs}\`\`\``
```

#### 1394. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12418` → after: `L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12419) · [Before (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12418)

```diff
-     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${sF.b.map((FF=>FF.signature)).join(", ")}`
+     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${as.b.map((ss=>ss.signature)).join(", ")}`
```

#### 1395. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12420` → after: `L12421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12421) · [Before (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12420)

```diff
- }, 56211: (FF, cF, IF) => {
+ }, 56320: (ss, Ms, qs) => {
```

#### 1396. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12422-L12424` → after: `L12423-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12423-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12423-L12427) · [Before (L12422-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12422-L12424)

```diff
-     e: () => DF,
-     i: () => LF,
-     k: () => dF,
+     d: () => Ss,
+     f: () => ps,
+     g: () => Ls,
+     h: () => ts,
+     l: () => Hs,
```

#### 1397. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12426-L12427` → after: `L12429-L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12429-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12429-L12430) · [Before (L12426-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12426-L12427)

```diff
-     o: () => CF,
-     s: () => TF,
+     n: () => Ts,
+     r: () => Is,
```

#### 1398. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L12429-L12434` → after: `L12432-L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L12432-L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L12432-L12435) · [Before (L12429-L12434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L12429-L12434)

```diff
-     w: () => qF,
-     x: () => tF,
-     B: () => BF,
-     F: () => yF,
-     I: () => PF,
-     L: () => zF
+     v: () => is,
+     y: () => ls,
+     C: () => ks,
+     F: () => Os
```

#### 1399. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14671-L14673` → after: `L14672-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14672-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14672-L14674) · [Before (L14671-L14673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14671-L14673)

```diff
-   var sF = IF(56217),
-     AF = IF(56197),
-     uF = IF(56054),
+   var as = qs(56327),
+     Ys = qs(56309),
+     bs = qs(56172),
```

#### 1400. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14680` → after: `L14681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14681) · [Before (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14680)

```diff
-     } = (0, AF.l)(`(${FF})`), KF = cF.statements[0];
+     } = (0, Ys.i)(`(${ss})`), Ps = Ms.statements[0];
```

#### 1401. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14682-L14683` → after: `L14683-L14684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14683-L14684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14683-L14684) · [Before (L14682-L14683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14682-L14683)

```diff
-     const sF = KF.expression;
-     return iF().isParenthesizedExpression(sF) ? sF.expression : sF
+     const as = Ps.expression;
+     return gs().isParenthesizedExpression(as) ? as.expression : as
```

#### 1402. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14718` → after: `L14719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14719) · [Before (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14718)

```diff
-     }(cF.startsWith("{") ? cF : `{${cF}}`);
+     }(Ms.startsWith("{") ? Ms : `{${Ms}}`);
```

#### 1403. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14721` → after: `L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14722) · [Before (L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14721)

```diff
-     let sF = null,
+     let as = null,
```

#### 1404. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14729` → after: `L14730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14730) · [Before (L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14729)

```diff
-       if (sF && AF > 0) sF[1] += `\n${cF}`;
+       if (as && Ys > 0) as[1] += `\n${Ms}`;
```

#### 1405. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14733` → after: `L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14734) · [Before (L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14733)

```diff
-         sF = [FF[1], FF[2]], KF.push(sF)
+         as = [ss[1], ss[2]], Ps.push(as)
```

#### 1406. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14736` → after: `L14737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14737) · [Before (L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14736)

```diff
-       AF = Math.max(0, AF + (null !== (oF = null === (rF = IF.match(/[[{(]/g)) || void 0 === rF ? void 0 : rF.length) && void 0 !== oF ? oF : 0) - (null !== (GF = null === (QF = IF.match(/[\]})]/g)) || void 0 === QF ? void 0 : QF.length) && void 0 !== GF ? GF : 0))
+       Ys = Math.max(0, Ys + (null !== (Fs = null === (zs = qs.match(/[[{(]/g)) || void 0 === zs ? void 0 : zs.length) && void 0 !== Fs ? Fs : 0) - (null !== (Xs = null === (os = qs.match(/[\]})]/g)) || void 0 === os ? void 0 : os.length) && void 0 !== Xs ? Xs : 0))
```

#### 1407. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14746` → after: `L14747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14747) · [Before (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14746)

```diff
-     let sF = bF(cF),
+     let as = vs(Ms),
```

#### 1408. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14749-L14750` → after: `L14750-L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14750-L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14750-L14751) · [Before (L14749-L14750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14749-L14750)

```diff
-     if (sF && oF(sF) || !KF || (uF = cF, AF = JSON.stringify(uF.replace(/^["'`]|["'`]$/g, "")), sF = bF(AF)), !sF || !oF(sF)) return {
-       problem: `${FF.key} must be a plain value like ${FF.value}, not ${cF}`
+     if (as && Fs(as) || !Ps || (bs = Ms, Ys = JSON.stringify(bs.replace(/^["'`]|["'`]$/g, "")), as = vs(Ys)), !as || !Fs(as)) return {
+       problem: `${ss.key} must be a plain value like ${ss.value}, not ${Ms}`
```

#### 1409. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14752-L14753` → after: `L14753-L14754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14753-L14754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14753-L14754) · [Before (L14752-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14752-L14753)

```diff
-     if ("number" === FF.kind && !rF(sF)) return {
-       problem: `${FF.key} must be a number, like ${FF.value}`
+     if ("number" === ss.kind && !zs(as)) return {
+       problem: `${ss.key} must be a number, like ${ss.value}`
```

#### 1410. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14755-L14756` → after: `L14756-L14757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14756-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14756-L14757) · [Before (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14755-L14756)

```diff
-     if ("boolean" === FF.kind && sF.kind !== iF().SyntaxKind.TrueKeyword && sF.kind !== iF().SyntaxKind.FalseKeyword) return {
-       problem: `${FF.key} must be true or false`
+     if ("boolean" === ss.kind && as.kind !== gs().SyntaxKind.TrueKeyword && as.kind !== gs().SyntaxKind.FalseKeyword) return {
+       problem: `${ss.key} must be true or false`
```

#### 1411. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14760-L14761` → after: `L14761-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14761-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14761-L14762) · [Before (L14760-L14761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14760-L14761)

```diff
-       }(sF) && (sF.kind !== iF().SyntaxKind.NullKeyword || "null" !== FF.value)) return {
-       problem: `${FF.key} must be a position [x, y, z], like ${"null"===FF.value?"[0, 10, 0]":FF.value}`
+       }(as) && (as.kind !== gs().SyntaxKind.NullKeyword || "null" !== ss.value)) return {
+       problem: `${ss.key} must be a position [x, y, z], like ${"null"===ss.value?"[0, 10, 0]":ss.value}`
```

#### 1412. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14763-L14764` → after: `L14764-L14765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14764-L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14764-L14765) · [Before (L14763-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14763-L14764)

```diff
-     if ("list" === FF.kind && !iF().isArrayLiteralExpression(sF)) return {
-       problem: `${FF.key} must be a list in [ ], like ${FF.value}`
+     if ("list" === ss.kind && !gs().isArrayLiteralExpression(as)) return {
+       problem: `${ss.key} must be a list in [ ], like ${ss.value}`
```

#### 1413. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14766-L14768` → after: `L14767-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14767-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14767-L14769) · [Before (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14766-L14768)

```diff
-     if ("list" === FF.kind && FF.names && IF && iF().isArrayLiteralExpression(sF)) return function(FF, cF, IF, KF) {
-       const sF = FF => FF.elements.flatMap(((cF, KF) => {
-           if (iF().isArrayLiteralExpression(cF)) return sF(cF);
+     if ("list" === ss.kind && ss.names && qs && gs().isArrayLiteralExpression(as)) return function(ss, Ms, qs, Ps) {
+       const as = ss => ss.elements.flatMap(((Ms, Ps) => {
+           if (gs().isArrayLiteralExpression(Ms)) return as(Ms);
```

#### 1414. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14777` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14778) · [Before (L14777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14777)

```diff
-           return iF().isArrayLiteralExpression(cF) ? sF(cF) : null !== GF(cF) ? [cF] : []
+           return gs().isArrayLiteralExpression(Ms) ? as(Ms) : null !== Xs(Ms) ? [Ms] : []
```

#### 1415. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14779` → after: `L14780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14780) · [Before (L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14779)

```diff
-         uF = sF(cF),
+         bs = as(Ms),
```

#### 1416. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14790-L14792` → after: `L14791-L14793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14791-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14791-L14793) · [Before (L14790-L14792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14790-L14792)

```diff
-           const sF = FF => KF.properties.find((cF => iF().isPropertyAssignment(cF) && cF.name.getText().replace(/["']/g, "") === FF)),
-             AF = sF("action"),
-             uF = AF ? QF.get(null !== (cF = GF(AF.initializer)) && void 0 !== cF ? cF : "") : void 0;
+           const as = ss => Ps.properties.find((Ms => gs().isPropertyAssignment(Ms) && Ms.name.getText().replace(/["']/g, "") === ss)),
+             Ys = as("action"),
+             bs = Ys ? os.get(null !== (Ms = Xs(Ys.initializer)) && void 0 !== Ms ? Ms : "") : void 0;
```

#### 1417. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14796` → after: `L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14797) · [Before (L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14796)

```diff
-             named: void 0 !== sF("name")
+             named: void 0 !== as("name")
```

#### 1418. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14801` → after: `L14802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14802) · [Before (L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14801)

```diff
-         const FF = null !== (zF = GF(iF)) && void 0 !== zF ? zF : "",
+         const ss = null !== (Os = Xs(gs)) && void 0 !== Os ? Os : "",
```

#### 1419. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14803-L14807` → after: `L14804-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14804-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14804-L14808) · [Before (L14803-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14803-L14807)

```diff
-           sF = null === cF ? YF(iF) : void 0;
-         if (sF) {
-           const cF = sF.named ? `item: ${JSON.stringify(sF.item)}` : `item: ${JSON.stringify(sF.item)}, name: ${JSON.stringify(FF)}`;
-           rF.unshift(`"${FF}" isn't an item, so it is a ${sF.item}${sF.named?"":` named "${FF}"`}`), oF = `${oF.slice(0,sF.property.getStart()-bF)}${cF}${oF.slice(sF.property.getEnd()-bF)}`
-         } else null === cF ? kF.unshift(`"${FF}"`) : cF !== FF && (rF.unshift(`"${FF}" is "${cF}"`), oF = `${oF.slice(0,iF.getStart()-bF)}${JSON.stringify(cF)}${oF.slice(iF.getEnd()-bF)}`)
+           as = null === Ms ? Bs(gs) : void 0;
+         if (as) {
+           const Ms = as.named ? `item: ${JSON.stringify(as.item)}` : `item: ${JSON.stringify(as.item)}, name: ${JSON.stringify(ss)}`;
+           zs.unshift(`"${ss}" isn't an item, so it is a ${as.item}${as.named?"":` named "${ss}"`}`), Fs = `${Fs.slice(0,as.property.getStart()-vs)}${Ms}${Fs.slice(as.property.getEnd()-vs)}`
+         } else null === Ms ? ds.unshift(`"${ss}"`) : Ms !== ss && (zs.unshift(`"${ss}" is "${Ms}"`), Fs = `${Fs.slice(0,gs.getStart()-vs)}${JSON.stringify(Ms)}${Fs.slice(gs.getEnd()-vs)}`)
```

#### 1420. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14810` → after: `L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14811) · [Before (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14810)

```diff
-         problem: `${kF.join(", ")} ${1===kF.length?"item"===IF?"isn't an":"isn't a":"aren't"} ${IF} name${1===kF.length?"":"s"}, so ${FF.key} kept ${FF.value}`
+         problem: `${ds.join(", ")} ${1===ds.length?"item"===qs?"isn't an":"isn't a":"aren't"} ${qs} name${1===ds.length?"":"s"}, so ${ss.key} kept ${ss.value}`
```

#### 1421. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14818` → after: `L14819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14819) · [Before (L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14818)

```diff
-     }(FF, sF, FF.names, IF);
+     }(ss, as, ss.names, qs);
```

#### 1422. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14820` → after: `L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14821) · [Before (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14820)

```diff
-       const cF = GF(sF);
+       const Ms = Xs(as);
```

#### 1423. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14822` → after: `L14823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14823) · [Before (L14822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14822)

```diff
-         problem: `${FF.key} must be text in quotes, like ${FF.value}`
+         problem: `${ss.key} must be text in quotes, like ${ss.value}`
```

#### 1424. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14827` → after: `L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14828) · [Before (L14827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14827)

```diff
-           problem: `"${cF}" isn't ${"item"===FF.kind?"an":"a"} ${FF.kind} name, so ${FF.key} kept ${FF.value}`
+           problem: `"${Ms}" isn't ${"item"===ss.kind?"an":"a"} ${ss.kind} name, so ${ss.key} kept ${ss.value}`
```

#### 1425. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14831` → after: `L14832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14832) · [Before (L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14831)

```diff
-           fixed: `"${cF}" is "${KF}"`
+           fixed: `"${Ms}" is "${Ps}"`
```

#### 1426. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14836` → after: `L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14837) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14836)

```diff
-       value: sF.getText()
+       value: as.getText()
```

#### 1427. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14861` → after: `L14862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14862) · [Before (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14861)

```diff
-     return null !== (cF = zF.find((FF => JF(FF.name) === IF || JF(FF.title) === IF))) && void 0 !== cF ? cF : null
+     return null !== (Ms = Os.find((ss => Ds(ss.name) === qs || Ds(ss.title) === qs))) && void 0 !== Ms ? Ms : null
```

#### 1428. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14866` → after: `L14867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14867) · [Before (L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14866)

```diff
-     return null !== (cF = sF.b.find((cF => cF.name === FF))) && void 0 !== cF ? cF : null
+     return null !== (Ms = as.b.find((Ms => Ms.name === ss))) && void 0 !== Ms ? Ms : null
```

#### 1429. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14873` → after: `L14874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14874) · [Before (L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14873)

```diff
-       return 0 === FF.length ? "" : `const CONFIG = {\n${FF.map((FF=>{var IF;return`\t${FF.key}: ${null!==(IF=cF.get(FF.key))&&void 0!==IF?IF:FF.value}, // ${FF.about}`})).join("\n")}\n}`
+       return 0 === ss.length ? "" : `const CONFIG = {\n${ss.map((ss=>{var qs;return`\t${ss.key}: ${null!==(qs=Ms.get(ss.key))&&void 0!==qs?qs:ss.value}, // ${ss.about}`})).join("\n")}\n}`
```

#### 1430. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14875` → after: `L14876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14876) · [Before (L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14875)

```diff
-     return `${""===IF?"":`${IF}\n\n`}${FF.code.trim()}\n`
+     return `${""===qs?"":`${qs}\n\n`}${ss.code.trim()}\n`
```

#### 1431. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14882-L14885` → after: `L14883-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14883-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14883-L14886) · [Before (L14882-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14882-L14885)

```diff
-         const sF = VF(FF);
-         if (sF && !IF.has(sF.group)) {
-           IF.add(sF.group);
-           for (const FF of null !== (AF = sF.uses) && void 0 !== AF ? AF : []) {
+         const as = Gs(ss);
+         if (as && !qs.has(as.group)) {
+           qs.add(as.group);
+           for (const ss of null !== (Ys = as.uses) && void 0 !== Ys ? Ys : []) {
```

#### 1432. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14889` → after: `L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14890) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14889)

```diff
-           cF.push(sF)
+           Ms.push(as)
```

#### 1433. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14892` → after: `L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14893) · [Before (L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14892)

```diff
-     for (const sF of FF) KF(sF);
+     for (const as of ss) Ps(as);
```

#### 1434. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14901` → after: `L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14902) · [Before (L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14901)

```diff
-       KF = new RegExp(`function ${cF.name}\\s*\\([^)]*\\)\\s*\\{`).exec(FF);
+       Ps = new RegExp(`function ${Ms.name}\\s*\\([^)]*\\)\\s*\\{`).exec(ss);
```

#### 1435. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14907` → after: `L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14908) · [Before (L14907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14907)

```diff
-     if (!(0, AF.t)(FF)) return {
+     if (!(0, Ys.q)(ss)) return {
```

#### 1436. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14914-L14917` → after: `L14915-L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14915-L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14915-L14918) · [Before (L14914-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14914-L14917)

```diff
-       const FF = (0, AF.w)(IF),
-         uF = [...(0, AF.r)(IF)].filter((KF => {
-           const sF = VF(KF);
-           return null !== sF && !cF.has(KF) && (!FF.has(KF) || eF(IF, sF))
+       const ss = (0, Ys.s)(qs),
+         bs = [...(0, Ys.m)(qs)].filter((Ps => {
+           const as = Gs(Ps);
+           return null !== as && !Ms.has(Ps) && (!ss.has(Ps) || cs(qs, as))
```

#### 1437. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14925` → after: `L14926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14926) · [Before (L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14925)

```diff
-         bF && bF.text !== IF && (IF = bF.text, iF = !0, FF.has(cF.name) || KF.push(...sF.b.filter((FF => FF.group === cF.group && uF.includes(FF.name))).map((FF => FF.name))))
+         vs && vs.text !== qs && (qs = vs.text, gs = !0, ss.has(Ms.name) || Ps.push(...as.b.filter((ss => ss.group === Ms.group && bs.includes(ss.name))).map((ss => ss.name))))
```

#### 1438. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14936-L14938` → after: `L14937-L14939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14937-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14937-L14939) · [Before (L14936-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14936-L14938)

```diff
-     const sF = SF(cF);
-     return sF ? qF(FF, sF, IF, KF) : {
-       error: `There is no prefab called ${cF}. The prefabs are: ${zF.map((FF=>FF.name)).join(", ")}.`
+     const as = ts(Ms);
+     return as ? Is(ss, as, qs, Ps) : {
+       error: `There is no prefab called ${Ms}. The prefabs are: ${Os.map((ss=>ss.name)).join(", ")}.`
```

#### 1439. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14943` → after: `L14944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14944) · [Before (L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14943)

```diff
-     const IF = [...(0, AF.w)(cF.code)].filter((FF => "CONFIG" !== FF && !(0, AF.f)(FF)));
+     const qs = [...(0, Ys.s)(Ms.code)].filter((ss => "CONFIG" !== ss && !(0, Ys.f)(ss)));
```

#### 1440. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14945` → after: `L14946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14946) · [Before (L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14945)

```diff
-     const KF = (0, AF.t)(FF) ? (0, AF.w)(FF) : new Set;
+     const Ps = (0, Ys.q)(ss) ? (0, Ys.s)(ss) : new Set;
```

#### 1441. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14954` → after: `L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14955) · [Before (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14954)

```diff
-       const [, IF, KF, sF] = cF;
+       const [, qs, Ps, as] = Ms;
```

#### 1442. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14959` → after: `L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14960) · [Before (L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14959)

```diff
-         about: sF
+         about: as
```

#### 1443. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14967` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14968) · [Before (L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14967)

```diff
-     for (const KF of RF((0, AF.r)(FF.code)))
+     for (const Ps of Us((0, Ys.m)(ss.code)))
```

#### 1444. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14973` → after: `L14974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14974) · [Before (L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14973)

```diff
-     const sF = aF(cF),
+     const as = ns(Ms),
```

#### 1445. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14976` → after: `L14977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14977) · [Before (L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14976)

```diff
-           sF = [],
+           as = [],
```

#### 1446. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14982` → after: `L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14983) · [Before (L14982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14982)

```diff
-             sF.push(`${FF.name} has no setting ${iF}`);
+             as.push(`${ss.name} has no setting ${gs}`);
```

#### 1447. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14987` → after: `L14988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14988) · [Before (L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14987)

```diff
-           "problem" in oF ? sF.push(oF.problem) : (KF.set(cF.key, oF.value), oF.fixed && AF.push(oF.fixed))
+           "problem" in Fs ? as.push(Fs.problem) : (Ps.set(Ms.key, Fs.value), Fs.fixed && Ys.push(Fs.fixed))
```

#### 1448. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14991` → after: `L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14992) · [Before (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14991)

```diff
-           problems: sF,
+           problems: as,
```

#### 1449. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14996` → after: `L14997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14997) · [Before (L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14996)

```diff
-         settings: [...cF.settings, ...sF]
+         settings: [...Ms.settings, ...as]
```

#### 1450. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14998` → after: `L14999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L14999) · [Before (L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L14998)

```diff
-       iF = sF.filter((FF => uF.values.has(FF.key))),
+       gs = as.filter((ss => bs.values.has(ss.key))),
```

#### 1451. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15005` → after: `L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15006) · [Before (L15005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15005)

```diff
-         heading: "" === FF.trim() ? void 0 : `// ---- ${cF.title} (ready-made) ----`
+         heading: "" === ss.trim() ? void 0 : `// ---- ${Ms.title} (ready-made) ----`
```

#### 1452. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15008` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15009) · [Before (L15008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15008)

```diff
-       error: (0, AF.t)(FF) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
+       error: (0, Ys.q)(ss) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
```

#### 1453. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15022` → after: `L15023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15023) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15022)

```diff
-     return `- ${FF.name}: ${FF.summary}. Settings: ${FF.settings.map((FF=>FF.key)).join(", ")}`
+     return `- ${ss.name}: ${ss.summary}. Settings: ${ss.settings.map((ss=>ss.key)).join(", ")}`
```

#### 1454. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15027` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15028) · [Before (L15027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15027)

```diff
-     const IF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.trim().toLowerCase()) && void 0 !== cF ? cF : "",
+     const qs = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.trim().toLowerCase()) && void 0 !== Ms ? Ms : "",
```

#### 1455. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15030-L15031` → after: `L15031-L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15031-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15031-L15032) · [Before (L15030-L15031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15030-L15031)

```diff
-       uF = KF ? sF.b.filter((FF => FF.category === KF)) : [];
-     return `${KF?`Prefabs for ${BF.get(KF)}:`:""===IF||"all"===IF?"Every prefab:":`There is no category ${FF}. Every prefab:`}\n${AF.length>0?AF.map(PF).join("\n"):"(none yet)"}${uF.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${uF.map((FF= … [truncated]
+       bs = Ps ? as.b.filter((ss => ss.category === Ps)) : [];
+     return `${Ps?`Prefabs for ${is.get(Ps)}:`:""===qs||"all"===qs?"Every prefab:":`There is no category ${ss}. Every prefab:`}\n${Ys.length>0?Ys.map(ks).join("\n"):"(none yet)"}${bs.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${bs.map((ss= … [truncated]
```

#### 1456. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15036-L15039` → after: `L15037-L15040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15037-L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15037-L15040) · [Before (L15036-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15036-L15039)

```diff
-     const KF = [...FF.settings, ...aF(FF)].map((FF => `- ${FF.key} (${FF.kind}, default ${FF.value}): ${FF.about}`)).join("\n"),
-       sF = null !== (IF = FF.changeable) && void 0 !== IF && IF.length ? `\nFunctions to replace by name for a game of their own:\n${FF.changeable.map((FF=>`- ${FF.name}: ${FF.about}`)).join("\n")}` : "",
-       AF = cF ? `\nIts code, as it goes in with the default settings:\n${tF(FF)}` : "";
-     return `${FF.name} (${FF.title}): ${FF.summary}.\nHow it plays: ${FF.howItPlays}\nSettings:\n${KF}${sF}${FF.setup?`\nThe creator sets up: ${FF.setup}`:""}${AF}`
+     const Ps = [...ss.settings, ...ns(ss)].map((ss => `- ${ss.key} (${ss.kind}, default ${ss.value}): ${ss.about}`)).join("\n"),
+       as = null !== (qs = ss.changeable) && void 0 !== qs && qs.length ? `\nFunctions to replace by name for a game of their own:\n${ss.changeable.map((ss=>`- ${ss.name}: ${ss.about}`)).join("\n")}` : "",
+       Ys = Ms ? `\nIts code, as it goes in with the default settings:\n${Zs(ss)}` : "";
+     return `${ss.name} (${ss.title}): ${ss.summary}.\nHow it plays: ${ss.howItPlays}\nSettings:\n${Ps}${as}${ss.setup?`\nThe creator sets up: ${ss.setup}`:""}${Ys}`
```

#### 1457. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15047` → after: `L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15048) · [Before (L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15047)

```diff
-       KF = ` ${FF.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
+       Ps = ` ${ss.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
```

#### 1458. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15049-L15050` → after: `L15050-L15051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15050-L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15050-L15051) · [Before (L15049-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15049-L15050)

```diff
-       const cF = FF.keywords.map((FF => FF.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((FF => FF.includes(" ") ? KF.includes(` ${FF} `) : IF.has(FF))),
-         sF = Math.min(...cF.map((FF => KF.indexOf(` ${FF} `))));
+       const Ms = ss.keywords.map((ss => ss.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((ss => ss.includes(" ") ? Ps.includes(` ${ss} `) : qs.has(ss))),
+         as = Math.min(...Ms.map((ss => Ps.indexOf(` ${ss} `))));
```

#### 1459. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15054` → after: `L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15055) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15054)

```diff
-         first: sF
+         first: as
```

#### 1460. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15060-L15061` → after: `L15061-L15062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15061-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15061-L15062) · [Before (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15060-L15061)

```diff
-     const FF = sF.b.map((FF => `## ${FF.name}\nReady-made function (${FF.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${FF.about}\n\nUsage: \`${FF.signature}\`\n\n\`\`\`js\n${FF.example}\n\`\`\``)),
-       cF = zF.map((FF => `## ${FF.name}\nPrefab (${FF.kind}, ${FF.category}): put in with use_prefab. ${dF(FF,!1)}`));
+     const ss = as.b.map((ss => `## ${ss.name}\nReady-made function (${ss.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${ss.about}\n\nUsage: \`${ss.signature}\`\n\n\`\`\`js\n${ss.example}\n\`\`\``)),
+       Ms = Os.map((ss => `## ${ss.name}\nPrefab (${ss.kind}, ${ss.category}): put in with use_prefab. ${Ls(ss,!1)}`));
```

#### 1461. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15063-L15064` → after: `L15064-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15064-L15065) · [Before (L15063-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15063-L15064)

```diff
-       helpers: `# Ready-made functions\n\n${FF.join("\n\n")}\n`,
-       prefabs: `# Prefabs\n\n${cF.join("\n\n")}\n`
+       helpers: `# Ready-made functions\n\n${ss.join("\n\n")}\n`,
+       prefabs: `# Prefabs\n\n${Ms.join("\n\n")}\n`
```

#### 1462. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15067` → after: `L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15068) · [Before (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15067)

```diff
- }, 56144: (FF, cF, IF) => {
+ }, 56262: (ss, Ms, qs) => {
```

#### 1463. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15071-L15072` → after: `L15072-L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15072-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15072-L15074) · [Before (L15071-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15071-L15072)

```diff
-     k: () => QF,
-     m: () => YF,
+     j: () => os,
+     l: () => Bs,
+     n: () => as,
```

#### 1464. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15074-L15075` → after: `L15076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15076) · [Before (L15074-L15075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15074-L15075)

```diff
-     r: () => AF,
-     t: () => GF
+     s: () => Xs
```

#### 1465. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15077-L15078` → after: `L15078-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15078-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15078-L15079) · [Before (L15077-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15077-L15078)

```diff
-   var KF = IF(56152);
-   const sF = 8,
+   var Ps = qs(56264);
+   const as = 8,
```

#### 1466. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15088` → after: `L15089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15089) · [Before (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15088)

```diff
-       cF = `${FF.slice(0,Math.max(FF.lastIndexOf(" "),AF/2)).trimEnd()}\u2026`
+       Ms = `${ss.slice(0,Math.max(ss.lastIndexOf(" "),Ys/2)).trimEnd()}\u2026`
```

#### 1467. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15102` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15103) · [Before (L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15102)

```diff
-       sF = new Set,
+       as = new Set,
```

#### 1468. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15105` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15106) · [Before (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15105)

```diff
-         const cF = (0, KF.f)(FF),
+         const Ms = (0, Ps.g)(ss),
```

#### 1469. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15125` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15126) · [Before (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15125)

```diff
-       for (const AF of (0, KF.t)(uF)) cF.has(AF) ? IF.add(AF) : sF.add(AF);
+       for (const Ys of (0, Ps.t)(bs)) Ms.has(Ys) ? qs.add(Ys) : as.add(Ys);
```

#### 1470. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15127` → after: `L15128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15128) · [Before (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15127)

```diff
-         iF = FF.length > 0 || !/\bplayerCommand\b/.test(uF) ? FF : [uF];
+         gs = ss.length > 0 || !/\bplayerCommand\b/.test(bs) ? ss : [bs];
```

#### 1471. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15129` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15130) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15129)

```diff
-         for (const FF of cF.matchAll(oF)) AF.add(`/${FF[1].split(/\s/)[0]}`)
+         for (const ss of Ms.matchAll(Fs)) Ys.add(`/${ss[1].split(/\s/)[0]}`)
```

#### 1472. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15135` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15136) · [Before (L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15135)

```diff
-       functions: GF(sF)
+       functions: Xs(as)
```

#### 1473. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15172` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15173) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15172)

```diff
-     return `When: ${FF.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
+     return `When: ${ss.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
```

#### 1474. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15176` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15177) · [Before (L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15176)

```diff
-     return [FF.callbacks.length > 0 ? `Callbacks: ${FF.callbacks.join(", ")}` : "", FF.commands.length > 0 ? `Commands: ${FF.commands.join(", ")}` : "", FF.functions.length > 0 ? `Functions: ${FF.functions.join(", ")}` : ""].filter((FF => "" !== FF)).join("\n")
+     return [ss.callbacks.length > 0 ? `Callbacks: ${ss.callbacks.join(", ")}` : "", ss.commands.length > 0 ? `Commands: ${ss.commands.join(", ")}` : "", ss.functions.length > 0 ? `Functions: ${ss.functions.join(", ")}` : ""].filter((ss => "" !== ss)).join("\n")
```

#### 1475. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15184` → after: `L15185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15185) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15184)

```diff
-       this.store = FF, this.signal = cF, this.SG = new Map
+       this.store = ss, this.signal = Ms, this.uz = new Map
```

#### 1476. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15192` → after: `L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15193) · [Before (L15192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15192)

```diff
-           return null !== (IF = await this.read(FF)) && void 0 !== IF ? IF : cF
+           return null !== (qs = await this.read(ss)) && void 0 !== qs ? qs : Ms
```

#### 1477. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15194-L15195` → after: `L15195-L15196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15195-L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15195-L15196) · [Before (L15194-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15194-L15195)

```diff
-         this.SG.set(FF, KF), KF.then(cF)
-       }))) && void 0 !== IF ? IF : () => {}
+         this.uz.set(ss, Ps), Ps.then(Ms)
+       }))) && void 0 !== qs ? qs : () => {}
```

#### 1478. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15201` → after: `L15202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15202) · [Before (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15201)

```diff
-       return this.update(FF, (FF => FF.includes(cF) || FF.length >= sF ? FF : [...FF, cF]))
+       return this.update(ss, (ss => ss.includes(Ms) || ss.length >= as ? ss : [...ss, Ms]))
```

#### 1479. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15211` → after: `L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15212) · [Before (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15211)

```diff
-           return await this.store.update(this.storeKey(FF), (FF => cF(zF(FF) ? FF.slice(0, sF) : IF)))
+           return await this.store.update(this.storeKey(ss), (ss => Ms(Os(ss) ? ss.slice(0, as) : qs)))
```

#### 1480. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15213` → after: `L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15214) · [Before (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15213)

```diff
-         const AF = cF(null !== (KF = await this.read(FF)) && void 0 !== KF ? KF : IF);
+         const Ys = Ms(null !== (Ps = await this.read(ss)) && void 0 !== Ps ? Ps : qs);
```

#### 1481. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15216` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15217) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15216)

```diff
-       this.SG.set(FF, KF);
+       this.uz.set(ss, Ps);
```

#### 1482. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15221` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15222) · [Before (L15221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15221)

```diff
-       return this.store.getItem(this.storeKey(FF)).then((FF => zF(FF) ? FF.slice(0, sF) : null)).catch((() => null))
+       return this.store.getItem(this.storeKey(ss)).then((ss => Os(ss) ? ss.slice(0, as) : null)).catch((() => null))
```

#### 1483. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15224-L15225` → after: `L15225-L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15225-L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15225-L15226) · [Before (L15224-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15224-L15225)

```diff
-       let cF = this.SG.get(FF);
-       return cF || (cF = this.read(FF).then((FF => null !== FF && void 0 !== FF ? FF : [])), this.SG.set(FF, cF)), cF
+       let Ms = this.uz.get(ss);
+       return Ms || (Ms = this.read(ss).then((ss => null !== ss && void 0 !== ss ? ss : [])), this.uz.set(ss, Ms)), Ms
```

#### 1484. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15228` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15229) · [Before (L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15228)

```diff
-       return `worldCodeAiNotes:${FF}`
+       return `worldCodeAiNotes:${ss}`
```

#### 1485. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15231` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15232) · [Before (L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15231)

```diff
- }, 56163: (FF, cF, IF) => {
+ }, 56276: (ss, Ms, qs) => {
```

#### 1486. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15233-L15235` → after: `L15234-L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15234-L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15234-L15236) · [Before (L15233-L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15233-L15235)

```diff
-     d: () => iF,
-     h: () => bF,
-     i: () => oF
+     b: () => gs,
+     c: () => vs,
+     f: () => Fs
```

#### 1487. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15238` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15239) · [Before (L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15238)

```diff
-     sF = 90,
+     as = 90,
```

#### 1488. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15245-L15247` → after: `L15246-L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15246-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15246-L15248) · [Before (L15245-L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15245-L15247)

```diff
-       sF = new Set((null !== (cF = FF.match(AF)) && void 0 !== cF ? cF : []).map((FF => FF.toLowerCase().replace(/s$/, "")))).size,
-       iF = (null !== (IF = FF.match(uF)) && void 0 !== IF ? IF : []).length;
-     return sF >= 2 && iF >= 2 || KF >= 30 && iF >= 3
+       as = new Set((null !== (Ms = ss.match(Ys)) && void 0 !== Ms ? Ms : []).map((ss => ss.toLowerCase().replace(/s$/, "")))).size,
+       gs = (null !== (qs = ss.match(bs)) && void 0 !== qs ? qs : []).length;
+     return as >= 2 && gs >= 2 || Ps >= 30 && gs >= 3
```

#### 1489. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15251-L15252` → after: `L15252-L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15252-L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15252-L15253) · [Before (L15251-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15251-L15252)

```diff
-     const cF = FF.split(/\n|\|/).map((FF => FF.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((FF => "" !== FF)).slice(0, KF).map((FF => FF.length > sF ? `${FF.slice(0,sF-1).trimEnd()}\u2026` : FF));
-     return cF.length >= 2 ? cF : []
+     const Ms = ss.split(/\n|\|/).map((ss => ss.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((ss => "" !== ss)).slice(0, Ps).map((ss => ss.length > as ? `${ss.slice(0,as-1).trimEnd()}\u2026` : ss));
+     return Ms.length >= 2 ? Ms : []
```

#### 1490. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15256-L15257` → after: `L15257-L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15257-L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15257-L15258) · [Before (L15256-L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15256-L15257)

```diff
-     const IF = FF.map(((FF, IF) => `${IF+1}. ${FF}${IF<cF?" (built)":""}`)).join("\n");
-     return `Build step ${cF+1} of our plan now: ${FF[cF]}\nThe whole plan:\n${IF}\nBuild only step ${cF+1}, keeping what earlier steps built, so I can try it before the next.`
+     const qs = ss.map(((ss, qs) => `${qs+1}. ${ss}${qs<Ms?" (built)":""}`)).join("\n");
+     return `Build step ${Ms+1} of our plan now: ${ss[Ms]}\nThe whole plan:\n${qs}\nBuild only step ${Ms+1}, keeping what earlier steps built, so I can try it before the next.`
```

#### 1491. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15259` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15260) · [Before (L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15259)

```diff
- }, 56137: (FF, cF, IF) => {
+ }, 56250: (ss, Ms, qs) => {
```

#### 1492. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15267-L15269` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15270) · [Before (L15267-L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15267-L15269)

```diff
-     r: () => MF,
-     s: () => VF,
-     t: () => fF
+     u: () => Ws
```

#### 1493. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15271-L15278` → after: `L15272-L15279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15272-L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15272-L15279) · [Before (L15271-L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15271-L15278)

```diff
-   var KF = IF(6529),
-     sF = IF(56139),
-     AF = IF(39909),
-     uF = IF(56163),
-     iF = IF(56226),
-     bF = IF(56170),
-     oF = IF(56233),
-     rF = IF(56211);
+   var Ps = qs(6546),
+     as = qs(56254),
+     Ys = qs(39892),
+     bs = qs(56276),
+     gs = qs(56335),
+     vs = qs(56283),
+     Fs = qs(56341),
+     zs = qs(56320);
```

#### 1494. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15286` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15287) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15286)

```diff
-     zF = FF => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
+     Os = ss => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
```

#### 1495. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15288` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15289) · [Before (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15288)

```diff
-     JF = FF => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
+     Ds = ss => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
```

#### 1496. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15298` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15299) · [Before (L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15298)

```diff
-   const tF = `You looked at World Code: its files are below, their paths starting ${AF.l}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${AF. … [truncated]
+   const Zs = `You looked at World Code: its files are below, their paths starting ${Ys.m}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${Ys. … [truncated]
```

#### 1497. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15308` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15309) · [Before (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15308)

```diff
-       callStyle: pF = (0, iF.C)(IF),
+       callStyle: Qs = (0, gs.D)(qs),
```

#### 1498. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15312-L15314` → after: `L15313-L15315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15313-L15315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15313-L15315) · [Before (L15312-L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15312-L15314)

```diff
-     const eF = cF ? AF.d : MF,
-       DF = cF ? `${AF.l}index.js` : eF,
-       LF = (FF, cF) => (0, iF.k)(IF, FF, cF),
+     const cs = Ms ? Ys.e : Es,
+       Ss = Ms ? `${Ys.m}index.js` : cs,
+       ps = (ss, Ms) => (0, gs.m)(qs, ss, Ms),
```

#### 1499. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15317-L15332` → after: `L15318-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15318-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15318-L15333) · [Before (L15317-L15332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15317-L15332)

```diff
-       aF = CF("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${LF("edit_c … [truncated]
-       qF = CF("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
-       PF = CF("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
-       TF = CF("edit_file") ? `\nFor a file longer than ${YF} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${LF("edit_file … [truncated]
-       dF = cF ? `2. Then give the whole new code with a write_file call, exactly like this:\n${LF("write_file",{path:eF,why:"what the change does",content:SF.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${LF("write_file … [truncated]
-       XF = cF ? "" : ` If there is no code yet, write it in ${eF}.`,
-       yF = LF("switch_to_world_code", {}),
-       lF = cF ? zF ? `\n${tF}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
-       HF = RF && CF("use_prefab") && VF.length >= 2,
-       OF = HF ? VF.slice(0, 3).map((FF => FF.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
-       UF = HF ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
-       hF = CF("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
-       mF = CF("plan") ? `\n${"deepseek"===IF?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
-       nF = null !== (oF = VF[0]) && void 0 !== oF ? oF : (0, rF.m)("parkour"),
-       ZF = (null !== (GF = null === nF || void 0 === nF ? void 0 : nF.settings) && void 0 !== GF ? GF : []).slice(0, 2).map((FF => `${FF.key}: ${FF.value}`)).join("\n");
-     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
+       ns = Hs("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${ps("edit_c … [truncated]
+       Is = Hs("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
+       ks = Hs("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
+       xs = Hs("edit_file") ? `\nFor a file longer than ${Bs} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${ps("edit_file … [truncated]
+       Ls = Ms ? `2. Then give the whole new code with a write_file call, exactly like this:\n${ps("write_file",{path:cs,why:"what the change does",content:ts.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${ps("write_file … [truncated]
+       Ts = Ms ? "" : ` If there is no code yet, write it in ${cs}.`,
+       ls = ps("switch_to_world_code", {}),
+       As = Ms ? Os ? `\n${Zs}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
+       fs = Us && Hs("use_prefab") && Gs.length >= 2,
+       Rs = fs ? Gs.slice(0, 3).map((ss => ss.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
+       ys = fs ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
+       Cs = Hs("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
+       es = Hs("plan") ? `\n${"deepseek"===qs?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
+       hs = null !== (Fs = Gs[0]) && void 0 !== Fs ? Fs : (0, zs.h)("parkour"),
+       Ns = (null !== (Xs = null === hs || void 0 === hs ? void 0 : hs.settings) && void 0 !== Xs ? Xs : []).slice(0, 2).map((ss => `${ss.key}: ${ss.value}`)).join("\n");
+     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
```

#### 1500. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15334` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15335) · [Before (L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15334)

```diff
-       AF ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${sF.f}.` : "Most requests need no look-up: only look  … [truncated]
+       Ys ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${as.f}.` : "Most requests need no look-up: only look  … [truncated]
```

#### 1501. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15337` → after: `L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15338) · [Before (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15337)

```diff
-       iF.join("\n")
+       gs.join("\n")
```

#### 1502. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15339` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15340) · [Before (L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15339)

```diff
-     `}(FF,LF,BF)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
+     `}(ss,ps,is)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
```

#### 1503. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15342-L15343` → after: `L15343-L15344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15343-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15343-L15344) · [Before (L15342-L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15342-L15343)

```diff
-   function pF(FF, cF, IF) {
-     return Object.keys(FF).filter((FF => !IF || !(0, AF.f)(FF))).sort(((FF, IF) => (IF === cF ? 1 : 0) - (FF === cF ? 1 : 0) || FF.localeCompare(IF)))
+   function Qs(ss, Ms, qs) {
+     return Object.keys(ss).filter((ss => !qs || !(0, Ys.g)(ss))).sort(((ss, qs) => (qs === Ms ? 1 : 0) - (ss === Ms ? 1 : 0) || ss.localeCompare(qs)))
```

#### 1504. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15346-L15349` → after: `L15347-L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15347-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15347-L15350) · [Before (L15346-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15346-L15349)

```diff
-   function fF(FF, cF, IF) {
-     var KF;
-     const sF = pF(FF, cF, IF);
-     return null !== cF && sF.includes(cF) ? cF : null !== (KF = sF[0]) && void 0 !== KF ? KF : null
+   function Ws(ss, Ms, qs) {
+     var Ps;
+     const as = Qs(ss, Ms, qs);
+     return null !== Ms && as.includes(Ms) ? Ms : null !== (Ps = as[0]) && void 0 !== Ps ? Ps : null
```

#### 1505. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15352-L15353` → after: `L15353-L15354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15353-L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15353-L15354) · [Before (L15352-L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15352-L15353)

```diff
-   function MF(FF) {
-     return FF.includes("index.ts") ? "index.ts" : "index.js"
+   function Es(ss) {
+     return ss.includes("index.ts") ? "index.ts" : "index.js"
```

#### 1506. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15356-L15358` → after: `L15357-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15357-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15357-L15359) · [Before (L15356-L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15356-L15358)

```diff
-   function eF(FF) {
-     const cF = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${MF(FF)}`;
-     return `Only ${cF} runs by itself: another file runs when ${cF} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${cF}.\n`
+   function cs(ss) {
+     const Ms = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${Es(ss)}`;
+     return `Only ${Ms} runs by itself: another file runs when ${Ms} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${Ms}.\n`
```

#### 1507. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15361-L15362` → after: `L15362-L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15362-L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15362-L15363) · [Before (L15361-L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15361-L15362)

```diff
-   function DF(FF, cF) {
-     var IF;
+   function Ss(ss, Ms) {
+     var qs;
```

#### 1508. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15364-L15369` → after: `L15365-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15365-L15370) · [Before (L15364-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15364-L15369)

```diff
-       files: KF,
-       activePath: sF
-     } = FF, AF = !0 === FF.codeBlock, uF = pF(KF, sF, AF);
-     if (0 === uF.length || uF.every((FF => "" === KF[FF].trim()))) return AF ? "There is no code yet: the code block is empty." : uF.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-     const bF = null !== (IF = fF(KF, sF, AF)) && void 0 !== IF ? IF : uF[0];
-     return `${uF.length>1?`Their files:\n${uF.map((FF=>{const cF=""===(IF=KF[FF])?0:IF.replace(/\n$/,"").split("\n").length;var IF;return`- ${FF}: ${1===cF?"1 line":`${cF} lines`}${FF===bF?" (open in the editor, its code below)":""}`})).join("\n")}\n${AF?"":eF(uF)}\n`:""}${(0,iF. … [truncated]
+       files: Ps,
+       activePath: as
+     } = ss, Ys = !0 === ss.codeBlock, bs = Qs(Ps, as, Ys);
+     if (0 === bs.length || bs.every((ss => "" === Ps[ss].trim()))) return Ys ? "There is no code yet: the code block is empty." : bs.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
+     const vs = null !== (qs = Ws(Ps, as, Ys)) && void 0 !== qs ? qs : bs[0];
+     return `${bs.length>1?`Their files:\n${bs.map((ss=>{const Ms=""===(qs=Ps[ss])?0:qs.replace(/\n$/,"").split("\n").length;var qs;return`- ${ss}: ${1===Ms?"1 line":`${Ms} lines`}${ss===vs?" (open in the editor, its code below)":""}`})).join("\n")}\n${Ys?"":cs(bs)}\n`:""}${(0,gs. … [truncated]
```

#### 1509. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15372-L15373` → after: `L15373-L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15373-L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15373-L15374) · [Before (L15372-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15372-L15373)

```diff
-   function LF(FF) {
-     var cF, IF, KF;
+   function ps(ss) {
+     var Ms, qs, Ps;
```

#### 1510. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15375-L15415` → after: `L15376-L15416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15376-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15376-L15416) · [Before (L15375-L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15375-L15415)

```diff
-       codeBlock: !0 === FF.codeBlock,
-       hasCode: "" !== (null !== (cF = FF.files[null !== (IF = FF.activePath) && void 0 !== IF ? IF : ""]) && void 0 !== cF ? cF : "").trim(),
-       hasBigFile: Object.values(FF.files).some((FF => FF.length > YF)),
-       wantsExport: (0, iF.z)(FF.request),
-       canAsk: !0 === FF.canAsk,
-       canRemember: !0 === (null === (KF = FF.about) || void 0 === KF ? void 0 : KF.canRemember),
-       isBigRequest: (0, uF.d)(FF.request),
-       canLookUp: !0 === FF.canLookUp,
-       hasOtherFiles: Object.keys(FF.files).length > 1,
-       hasErrors: FF.errors.length > 0,
-       canChangeWorldCode: !0 === FF.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(FF.files).some(AF.f),
-       addsToEntryFile: !0 === FF.addsToEntryFile,
-       offersPrefabs: (0, oF.e)(FF.request, FF.files, CF(FF)),
-       listsPrefabs: CF(FF).categories,
-       looksUpDocs: !0 === FF.looksUpDocs
- ... (25 more removed lines; see GitHub link above)
+       codeBlock: !0 === ss.codeBlock,
+       hasCode: "" !== (null !== (Ms = ss.files[null !== (qs = ss.activePath) && void 0 !== qs ? qs : ""]) && void 0 !== Ms ? Ms : "").trim(),
+       hasBigFile: Object.values(ss.files).some((ss => ss.length > Bs)),
+       wantsExport: (0, gs.B)(ss.request),
+       canAsk: !0 === ss.canAsk,
+       canRemember: !0 === (null === (Ps = ss.about) || void 0 === Ps ? void 0 : Ps.canRemember),
+       isBigRequest: (0, bs.b)(ss.request),
+       canLookUp: !0 === ss.canLookUp,
+       hasOtherFiles: Object.keys(ss.files).length > 1,
+       hasErrors: ss.errors.length > 0,
+       canChangeWorldCode: !0 === ss.canChangeWorldCode,
+       hasWorldCodeFiles: Object.keys(ss.files).some(Ys.g),
+       addsToEntryFile: !0 === ss.addsToEntryFile,
+       offersPrefabs: (0, Fs.d)(ss.request, ss.files, Hs(ss)),
+       listsPrefabs: Hs(ss).categories,
+       looksUpDocs: !0 === ss.looksUpDocs
+ ... (25 more added lines; see GitHub link above)
```

#### 1511. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15417-L15418` → after: `L15418-L15419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15418-L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15418-L15419) · [Before (L15417-L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15417-L15418)

```diff
-         docsInTurn: BF = !1,
-         dB: SF = !1
+         docsInTurn: is = !1,
+         EJ: ts = !1
```

#### 1512. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15420-L15435` → after: `L15421-L15436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15421-L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15421-L15436) · [Before (L15420-L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15420-L15435)

```diff
-     const VF = "deepseek" === YF.format,
-       tF = Object.values(cF.files).join("\n"),
-       pF = cF.history.slice(-2).map((FF => FF.text)).join("\n"),
-       fF = `${cF.request}\n${pF}\n${cF.errors.join("\n")}`,
-       MF = !0 === cF.looksUpDocs,
-       eF = MF && !0 === cF.canLookUp ? [] : FF.find(fF, tF, kF),
-       qF = FF.matchItemAndBlockNames(fF, QF),
-       PF = !0 === cF.codeBlock,
-       TF = PF ? "myId" : "playerId",
-       dF = xF(cF, YF.format),
-       XF = dF.some((FF => "use_prefab" === FF.name)),
-       yF = !XF || VF && !0 !== LF(cF).offersPrefabs ? [] : (0, oF.r)(cF.request, cF.files, CF(cF)),
-       lF = XF ? (0, oF.o)(yF, CF(cF).categories, (0, rF.u)(cF.request, 1)[0]) : "",
-       HF = PF || !0 !== CF(cF).inlineCode ? "" : (0, oF.k)(cF.request),
-       OF = [eF.length > 0 ? `## Docs for this request\n${eF.map((FF=>FF.text)).join("\n\n")}` : "", qF.length > 0 ? `## Exact item and block names that match the request\n${qF.join(", ")}` : ""].filter((FF => "" !== FF)),
-       UF = [PF ? JF(MF) : zF(MF), ...MF ? [] : [PF ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${FF.index("callback")}` : `## Callbacks (all of them)\n${FF.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${FF. … [truncated]
+     const Gs = "deepseek" === Bs.format,
+       Zs = Object.values(Ms.files).join("\n"),
+       Qs = Ms.history.slice(-2).map((ss => ss.text)).join("\n"),
+       Ws = `${Ms.request}\n${Qs}\n${Ms.errors.join("\n")}`,
+       Es = !0 === Ms.looksUpDocs,
+       cs = Es && !0 === Ms.canLookUp ? [] : ss.find(Ws, Zs, ds),
+       Is = ss.matchItemAndBlockNames(Ws, os),
+       ks = !0 === Ms.codeBlock,
+       xs = ks ? "myId" : "playerId",
+       Ls = Ks(Ms, Bs.format),
+       Ts = Ls.some((ss => "use_prefab" === ss.name)),
+       ls = !Ts || Gs && !0 !== ps(Ms).offersPrefabs ? [] : (0, Fs.k)(Ms.request, Ms.files, Hs(Ms)),
+       As = Ts ? (0, Fs.i)(ls, Hs(Ms).categories, (0, zs.n)(Ms.request, 1)[0]) : "",
+       fs = ks || !0 !== Hs(Ms).inlineCode ? "" : (0, Fs.f)(Ms.request),
+       Rs = [cs.length > 0 ? `## Docs for this request\n${cs.map((ss=>ss.text)).join("\n\n")}` : "", Is.length > 0 ? `## Exact item and block names that match the request\n${Is.join(", ")}` : ""].filter((ss => "" !== ss)),
+       ys = [ks ? Ds(Es) : Os(Es), ...Es ? [] : [ks ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${ss.index("callback")}` : `## Callbacks (all of them)\n${ss.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${ss. … [truncated]
```

#### 1513. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15442-L15448` → after: `L15443-L15449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15443-L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15443-L15449) · [Before (L15442-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15442-L15448)

```diff
-         hasWorldCodeFiles: !0 === LF(cF).hasWorldCodeFiles,
-         hasLookedUp: (null !== (IF = null === (KF = cF.lookups) || void 0 === KF ? void 0 : KF.length) && void 0 !== IF ? IF : 0) > 0,
-         movesToWorldCode: !0 === cF.canChangeWorldCode,
-         listedPrefabs: yF,
-         guidesToPrefabs: !0 === CF(cF).guide
-       })].filter((FF => "" !== FF)).join("\n\n"),
-       hF = [{
+         hasWorldCodeFiles: !0 === ps(Ms).hasWorldCodeFiles,
+         hasLookedUp: (null !== (qs = null === (Ps = Ms.lookups) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== qs ? qs : 0) > 0,
+         movesToWorldCode: !0 === Ms.canChangeWorldCode,
+         listedPrefabs: ls,
+         guidesToPrefabs: !0 === Hs(Ms).guide
+       })].filter((ss => "" !== ss)).join("\n\n"),
+       Cs = [{
```

#### 1514. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15450` → after: `L15451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15451) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15450)

```diff
-         content: (0, iF.b)(UF, dF, YF.format, YF.nativeTools)
+         content: (0, gs.e)(ys, Ls, Bs.format, Bs.nativeTools)
```

#### 1515. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15452-L15455` → after: `L15453-L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15453-L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15453-L15456) · [Before (L15452-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15452-L15455)

```diff
-     if (!VF)
-       for (const iF of cF.history) hF.push({
-         role: iF.role,
-         content: iF.text
+     if (!Gs)
+       for (const gs of Ms.history) Cs.push({
+         role: gs.role,
+         content: gs.text
```

#### 1516. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15457-L15464` → after: `L15458-L15465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15458-L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15458-L15465) · [Before (L15457-L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15457-L15464)

```diff
-     const mF = VF && !SF && cF.history.length > 0 ? `Earlier in this chat:\n${cF.history.map((FF=>`${"user"===FF.role?"They asked":"You answered"}: ${FF.text}`)).join("\n")}\n\n` : "",
-       nF = null !== (sF = cF.about) && void 0 !== sF && sF.notes.length ? `AI notes (notes they kept):\n${cF.about.notes.map((FF=>`- ${FF}`)).join("\n")}\n\n` : "",
-       ZF = null !== (AF = cF.about) && void 0 !== AF && AF.outline ? `Outline of their code:\n${cF.about.outline}\n\n` : "",
-       jF = cF.errors.length > 0 ? `\n\nErrors their world showed recently:\n${cF.errors.slice(-5).join("\n")}` : "",
-       NF = null === (uF = cF.failedEdits) || void 0 === uF || !uF.length || VF && SF ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,iF.o)(cF.failedEdits,YF.format)}`,
-       wF = [...BF ? OF : [], ...VF ? [lF, HF] : []].filter((FF => "" !== FF)).map((FF => `${FF}\n\n`)).join(""),
-       EF = null === (bF = cF.lookups) || void 0 === bF || !bF.length || VF && SF ? "" : `\n\nWhat you looked up for this request:\n${(0,iF.t)(cF.lookups,YF.format)}`;
-     return hF.push({
+     const es = Gs && !ts && Ms.history.length > 0 ? `Earlier in this chat:\n${Ms.history.map((ss=>`${"user"===ss.role?"They asked":"You answered"}: ${ss.text}`)).join("\n")}\n\n` : "",
+       hs = null !== (as = Ms.about) && void 0 !== as && as.notes.length ? `AI notes (notes they kept):\n${Ms.about.notes.map((ss=>`- ${ss}`)).join("\n")}\n\n` : "",
+       Ns = null !== (Ys = Ms.about) && void 0 !== Ys && Ys.outline ? `Outline of their code:\n${Ms.about.outline}\n\n` : "",
+       us = Ms.errors.length > 0 ? `\n\nErrors their world showed recently:\n${Ms.errors.slice(-5).join("\n")}` : "",
+       Vs = null === (bs = Ms.failedEdits) || void 0 === bs || !bs.length || Gs && ts ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,gs.q)(Ms.failedEdits,Bs.format)}`,
+       ws = [...is ? Rs : [], ...Gs ? [As, fs] : []].filter((ss => "" !== ss)).map((ss => `${ss}\n\n`)).join(""),
+       rs = null === (vs = Ms.lookups) || void 0 === vs || !vs.length || Gs && ts ? "" : `\n\nWhat you looked up for this request:\n${(0,gs.x)(Ms.lookups,Bs.format)}`;
+     return Cs.push({
```

#### 1517. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15467-L15480` → after: `L15468-L15481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15468-L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15468-L15481) · [Before (L15467-L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15467-L15480)

```diff
-     }), hF
-   }
- }, 56226: (FF, cF, IF) => {
-   IF.d(cF, {
-     C: () => YF,
-     b: () => QF,
-     f: () => GF,
-     j: () => JF,
-     k: () => kF,
-     o: () => SF,
-     p: () => BF,
-     t: () => zF,
-     x: () => oF,
-     z: () => bF
+     }), Cs
+   }
+ }, 56335: (ss, Ms, qs) => {
+   qs.d(Ms, {
+     A: () => Fs,
+     B: () => vs,
+     D: () => Bs,
+     e: () => os,
+     g: () => Xs,
+     k: () => Ds,
+     m: () => ds,
+     q: () => ts,
+     t: () => is,
+     x: () => Os
```

#### 1518. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15482-L15486` → after: `L15483-L15487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15483-L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15483-L15487) · [Before (L15482-L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15482-L15486)

```diff
-   var KF = IF(56183),
-     sF = IF(39909),
-     AF = IF(56170);
-   const uF = 7,
-     iF = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var Ps = qs(56297),
+     as = qs(39892),
+     Ys = qs(56283);
+   const bs = 7,
+     gs = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1519. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15488-L15489` → after: `L15489-L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15489-L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15489-L15490) · [Before (L15488-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15488-L15489)

```diff
-   function bF(FF) {
-     return iF.test(FF)
+   function vs(ss) {
+     return gs.test(ss)
```

#### 1520. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15492-L15496` → after: `L15493-L15497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15493-L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15493-L15497) · [Before (L15492-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15492-L15496)

```diff
-   function oF(FF) {
-     const cF = (FF.hasCode || FF.hasBigFile) && !FF.codeBlock || !0 === FF.hasWorldCodeFiles || !0 === FF.addsToEntryFile,
-       IF = !0 === FF.canLookUp,
-       KF = FF.codeBlock && !0 === FF.canChangeWorldCode && !0 !== FF.hasWorldCodeFiles && IF,
-       sF = {
+   function Fs(ss) {
+     const Ms = (ss.hasCode || ss.hasBigFile) && !ss.codeBlock || !0 === ss.hasWorldCodeFiles || !0 === ss.addsToEntryFile,
+       qs = !0 === ss.canLookUp,
+       Ps = ss.codeBlock && !0 === ss.canChangeWorldCode && !0 !== ss.hasWorldCodeFiles && qs,
+       as = {
```

#### 1521. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15498-L15499` → after: `L15499-L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15499-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15499-L15500) · [Before (L15498-L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15498-L15499)

```diff
-         edit_file: FF.hasBigFile,
-         replace_function: cF,
+         edit_file: ss.hasBigFile,
+         replace_function: Ms,
```

#### 1522. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15501-L15518` → after: `L15502-L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15502-L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15502-L15519) · [Before (L15501-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15501-L15518)

```diff
-         add_world_code: FF.codeBlock && !0 !== FF.hasWorldCodeFiles,
-         edit_code_in_place: FF.hasCode,
-         export_game: FF.wantsExport,
-         switch_to_world_code: FF.codeBlock,
-         ask_creator: FF.canAsk,
-         remember: !0 === FF.canRemember && !FF.codeBlock,
-         plan: !0 === FF.isBigRequest && FF.canAsk && !FF.codeBlock,
-         view_file: IF && !0 === FF.hasOtherFiles && !FF.codeBlock,
-         view_world_code: KF,
-         view_chunk: IF,
-         view_game_state: IF,
-         get_docs: IF,
-         fetch_url: IF && !0 === FF.looksUpDocs,
-         find_names: IF,
-         view_errors: IF && !0 === FF.hasErrors,
-         use_prefab: !0 === FF.offersPrefabs && !FF.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: ss.codeBlock && !0 !== ss.hasWorldCodeFiles,
+         edit_code_in_place: ss.hasCode,
+         export_game: ss.wantsExport,
+         switch_to_world_code: ss.codeBlock,
+         ask_creator: ss.canAsk,
+         remember: !0 === ss.canRemember && !ss.codeBlock,
+         plan: !0 === ss.isBigRequest && ss.canAsk && !ss.codeBlock,
+         view_file: qs && !0 === ss.hasOtherFiles && !ss.codeBlock,
+         view_world_code: Ps,
+         view_chunk: qs,
+         view_game_state: qs,
+         get_docs: qs,
+         fetch_url: qs && !0 === ss.looksUpDocs,
+         find_names: qs,
+         view_errors: qs && !0 === ss.hasErrors,
+         use_prefab: !0 === ss.offersPrefabs && !ss.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1523. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15520-L15522` → after: `L15521-L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15521-L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15521-L15523) · [Before (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15520-L15522)

```diff
-     let iF = AF.r.filter((FF => sF[FF.name]));
-     for (const bF of ["remember", "plan"]) iF.filter((FF => !(0, AF.i)(FF.name))).length > uF && (iF = iF.filter((FF => FF.name !== bF)));
-     return iF
+     let gs = Ys.m.filter((ss => as[ss.name]));
+     for (const vs of ["remember", "plan"]) gs.filter((ss => !(0, Ys.e)(ss.name))).length > bs && (gs = gs.filter((ss => ss.name !== vs)));
+     return gs
```

#### 1524. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15524` → after: `L15525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15525) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15524)

```diff
-   const rF = {
+   const zs = {
```

#### 1525. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15529-L15531` → after: `L15530-L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15530-L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15530-L15532) · [Before (L15529-L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15529-L15531)

```diff
-   function GF(FF) {
-     const cF = rF[FF ? "codeBlock" : "worldCode"];
-     return AF.r.filter((FF => cF.has(FF.name)))
+   function Xs(ss) {
+     const Ms = zs[ss ? "codeBlock" : "worldCode"];
+     return Ys.m.filter((ss => Ms.has(ss.name)))
```

#### 1526. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15534-L15535` → after: `L15535-L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15535-L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15535-L15536) · [Before (L15534-L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15534-L15535)

```diff
-   function kF(FF, cF, IF) {
-     return KF.k[FF].formatCall(cF, IF)
+   function ds(ss, Ms, qs) {
+     return Ps.i[ss].formatCall(Ms, qs)
```

#### 1527. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15538-L15539` → after: `L15539-L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15539-L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15539-L15540) · [Before (L15538-L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15538-L15539)

```diff
-   function QF(FF, cF, IF, sF) {
-     return KF.k[IF].declareTools(FF, cF, sF)
+   function os(ss, Ms, qs, as) {
+     return Ps.i[qs].declareTools(ss, Ms, as)
```

#### 1528. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15542-L15543` → after: `L15543-L15544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15543-L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15543-L15544) · [Before (L15542-L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15542-L15543)

```diff
-   function YF(FF) {
-     return KF.k[FF].callStyle
+   function Bs(ss) {
+     return Ps.i[ss].callStyle
```

#### 1529. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15546-L15547` → after: `L15547-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15547-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15547-L15548) · [Before (L15546-L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15546-L15547)

```diff
-   function zF(FF, cF) {
-     return FF.map((FF => KF.k[cF].lookupResult(FF.tool, FF.about, FF.text))).join("\n\n")
+   function Os(ss, Ms) {
+     return ss.map((ss => Ps.i[Ms].lookupResult(ss.tool, ss.about, ss.text))).join("\n\n")
```

#### 1530. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15550-L15551` → after: `L15551-L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15551-L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15551-L15552) · [Before (L15550-L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15550-L15551)

```diff
-   function BF(FF, cF, IF, sF) {
-     return cF.map((cF => KF.k[sF].fileResult(cF, FF[cF], cF === IF))).join("\n\n")
+   function is(ss, Ms, qs, as) {
+     return Ms.map((Ms => Ps.i[as].fileResult(Ms, ss[Ms], Ms === qs))).join("\n\n")
```

#### 1531. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15554-L15562` → after: `L15555-L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15555-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15555-L15563) · [Before (L15554-L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15554-L15562)

```diff
-   function JF(FF) {
-     const cF = null === FF.path ? FF.tool : `${FF.tool} ${FF.path}`;
-     var IF;
-     if ("prefab" === FF.reason) return `${cF}: ${null!==(IF=FF.detail)&&void 0!==IF?IF:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === FF.reason) return `${cF}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === FF.reason) return "write_file" === FF.tool ? `${cF}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${cF}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === FF.reason) return `${cF}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==FF.path&&(0,sF.f)(FF.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === FF.reason) return `${cF}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${cF}: search matched nothing in the file, so nothing changed. ${FF.closest?`The closest lines (${FF.closest.line}-${FF.closest.lastLine}) are:\n${FF.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${FF.functions.length>0?`, or use replace_f … [truncated]
+   function Ds(ss) {
+     const Ms = null === ss.path ? ss.tool : `${ss.tool} ${ss.path}`;
+     var qs;
+     if ("prefab" === ss.reason) return `${Ms}: ${null!==(qs=ss.detail)&&void 0!==qs?qs:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === ss.reason) return `${Ms}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === ss.reason) return "write_file" === ss.tool ? `${Ms}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${Ms}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === ss.reason) return `${Ms}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==ss.path&&(0,as.g)(ss.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === ss.reason) return `${Ms}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${Ms}: search matched nothing in the file, so nothing changed. ${ss.closest?`The closest lines (${ss.closest.line}-${ss.closest.lastLine}) are:\n${ss.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${ss.functions.length>0?`, or use replace_f … [truncated]
```

#### 1532. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15565-L15566` → after: `L15566-L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15566-L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15566-L15567) · [Before (L15565-L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15565-L15566)

```diff
-   function SF(FF, cF) {
-     return FF.map((FF => KF.k[cF].editFailure(FF.tool, JF(FF)))).join("\n\n")
+   function ts(ss, Ms) {
+     return ss.map((ss => Ps.i[Ms].editFailure(ss.tool, Ds(ss)))).join("\n\n")
```

#### 1533. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15568-L15575` → after: `L15569-L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15569-L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15569-L15576) · [Before (L15568-L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15568-L15575)

```diff
- }, 56170: (FF, cF, IF) => {
-   IF.d(cF, {
-     e: () => GF,
-     i: () => rF,
-     j: () => oF,
-     k: () => AF,
-     o: () => sF,
-     r: () => bF
+ }, 56283: (ss, Ms, qs) => {
+   qs.d(Ms, {
+     b: () => Xs,
+     e: () => zs,
+     f: () => Fs,
+     i: () => Ys,
+     l: () => as,
+     m: () => vs
```

#### 1534. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15577-L15578` → after: `L15578-L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15578-L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15578-L15579) · [Before (L15577-L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15577-L15578)

```diff
-   var KF = IF(6529);
-   const sF = {
+   var Ps = qs(6546);
+   const as = {
```

#### 1535. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15583-L15584` → after: `L15584-L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15584-L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15584-L15585) · [Before (L15583-L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15583-L15584)

```diff
-     AF = Object.keys(sF).map((FF => `"${FF}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     uF = {
+     Ys = Object.keys(as).map((ss => `"${ss}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     bs = {
```

#### 1536. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15588` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15589) · [Before (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15588)

```diff
-     iF = {
+     gs = {
```

#### 1537. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15594` → after: `L15595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15595) · [Before (L15594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15594)

```diff
-     bF = [{
+     vs = [{
```

#### 1538. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15605` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15606) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15605)

```diff
-           why: uF,
+           why: bs,
```

#### 1539. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15630` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15631) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15630)

```diff
-           why: uF,
+           why: bs,
```

#### 1540. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15663` → after: `L15664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15664) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15663)

```diff
-           why: uF,
+           why: bs,
```

#### 1541. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15692` → after: `L15693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15693) · [Before (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15692)

```diff
-           why: uF,
+           why: bs,
```

#### 1542. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15725` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15726) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15725)

```diff
-           why: uF
+           why: bs
```

#### 1543. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15762` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15763) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15762)

```diff
-           why: uF,
+           why: bs,
```

#### 1544. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15951` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15952) · [Before (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15951)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${KF.i} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${Ps.g} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1545. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15957` → after: `L15958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15958) · [Before (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15957)

```diff
-             description: `${KF.i}, or a page it links to`
+             description: `${Ps.g}, or a page it links to`
```

#### 1546. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L15975` → after: `L15976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR15976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L15976) · [Before (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L15975)

```diff
-             description: `${AF}, to list every one of them`
+             description: `${Ys}, to list every one of them`
```

#### 1547. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16068` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16069) · [Before (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16068)

```diff
-     if (!cF) throw new Error(`No AI Helper tool ${FF}`);
+     if (!Ms) throw new Error(`No AI Helper tool ${ss}`);
```

#### 1548. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16071` → after: `L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16072) · [Before (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16071)

```diff
- }, 56272: (FF, cF, IF) => {
+ }, 56368: (ss, Ms, qs) => {
```

#### 1549. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16074` → after: `L16075-L16077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16075-L16077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16075-L16077) · [Before (L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16074)

```diff
-     d: () => iF,
+     B: () => Gs,
+     F: () => vs,
+     e: () => gs,
```

#### 1550. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16076-L16078` → after: `L16079-L16080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16079-L16080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16079-L16080) · [Before (L16076-L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16076-L16078)

```diff
-     h: () => RF,
-     l: () => pF,
-     n: () => BF,
+     i: () => Us,
+     m: () => Qs,
```

#### 1551. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16083` → after: `L16084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16084) · [Before (L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16083)

```diff
-     y: () => VF
+     x: () => Ds
```

#### 1552. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16085-L16088` → after: `L16086-L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16086-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16086-L16089) · [Before (L16085-L16088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16085-L16088)

```diff
-   var KF = IF(1413),
-     sF = IF(56242),
-     AF = IF(56278),
-     uF = IF(56174);
+   var Ps = qs(1492),
+     as = qs(56345),
+     Ys = qs(56377),
+     bs = qs(56286);
```

#### 1553. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16091` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16092) · [Before (L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16091)

```diff
-       super(`AI key request: ${FF}`), this.problem = FF, this.retryAfterMs = cF, this.status = IF, this.detail = KF
+       super(`AI key request: ${ss}`), this.problem = ss, this.retryAfterMs = Ms, this.status = qs, this.detail = Ps
```

#### 1554. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16096` → after: `L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16097) · [Before (L16096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16096)

```diff
-     return ("" === cF ? FF : FF.split(cF).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+     return ("" === Ms ? ss : ss.split(Ms).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1555. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16100` → after: `L16101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16101) · [Before (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16100)

```diff
-     const IF = "custom" === cF ? "That server" : AF.v[cF].shortName;
+     const qs = "custom" === Ms ? "That server" : Ys.m[Ms].shortName;
```

#### 1556. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16103` → after: `L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16104) · [Before (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16103)

```diff
-         return `${IF} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${qs} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1557. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16107` → after: `L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16108) · [Before (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16107)

```diff
-         return `${IF} can't find that model. Check its name.`;
+         return `${qs} can't find that model. Check its name.`;
```

#### 1558. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16109` → after: `L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16110) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16109)

```diff
-         return "anthropic" === cF ? "Claude didn't accept your key: check it, or make a new one." : "custom" === cF ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === Ms ? "Claude didn't accept your key: check it, or make a new one." : "custom" === Ms ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1559. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16111` → after: `L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16112) · [Before (L16111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16111)

```diff
-         return "custom" === cF ? "That server stopped your key for now: it has used all it can." : `${IF} stopped your key for now: it has used all it can. Check it on ${IF}'s website.`;
+         return "custom" === Ms ? "That server stopped your key for now: it has used all it can." : `${qs} stopped your key for now: it has used all it can. Check it on ${qs}'s website.`;
```

#### 1560. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16113` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16114) · [Before (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16113)

```diff
-         return `${IF} doesn't work from where you are.`;
+         return `${qs} doesn't work from where you are.`;
```

#### 1561. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16117` → after: `L16118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16118) · [Before (L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16117)

```diff
-         return `${IF} had a problem with that. Try again in a minute.`
+         return `${qs} had a problem with that. Try again in a minute.`
```

#### 1562. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16125` → after: `L16126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16126) · [Before (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16125)

```diff
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${FF?` Your ${FF.name} call${FF.path?` for ${FF.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${ss?` Your ${ss.name} call${ss.path?` for ${ss.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1563. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16128-L16131` → after: `L16129-L16132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16129-L16132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16129-L16132) · [Before (L16128-L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16128-L16131)

```diff
-   function YF(FF) {
-     var cF;
-     const IF = FF.at(-1);
-     if (!IF || null !== (0, uF.d)(IF.name, IF.args) || function(FF) {
+   function Bs(ss) {
+     var Ms;
+     const qs = ss.at(-1);
+     if (!qs || null !== (0, bs.j)(qs.name, qs.args) || function(ss) {
```

#### 1564. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16133` → after: `L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16134) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16133)

```diff
-           return JSON.parse(FF), !0
+           return JSON.parse(ss), !0
```

#### 1565. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16137-L16138` → after: `L16138-L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16138-L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16138-L16139) · [Before (L16137-L16138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16137-L16138)

```diff
-       }(IF.args)) return;
-     const KF = null === (cF = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(IF.args)) || void 0 === cF ? void 0 : cF[1];
+       }(qs.args)) return;
+     const Ps = null === (Ms = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(qs.args)) || void 0 === Ms ? void 0 : Ms[1];
```

#### 1566. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16140-L16141` → after: `L16141-L16142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16141-L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16141-L16142) · [Before (L16140-L16141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16140-L16141)

```diff
-       name: IF.name || "write_file",
-       path: KF
+       name: qs.name || "write_file",
+       path: Ps
```

#### 1567. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16144-L16150` → after: `L16145-L16151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16145-L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16145-L16151) · [Before (L16144-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16144-L16150)

```diff
-   const zF = 1e4,
-     BF = 3e5,
-     JF = 16e3;
-   async function SF(FF, cF, IF, KF) {
-     if ("custom" !== FF && !(0, AF.i)(cF)) throw new Error(`AI key request to an unknown host for ${FF}`);
-     const sF = await fetch(cF, {
-       ...IF,
+   const Os = 1e4,
+     is = 3e5,
+     Ds = 16e3;
+   async function ts(ss, Ms, qs, Ps) {
+     if ("custom" !== ss && !(0, Ys.g)(Ms)) throw new Error(`AI key request to an unknown host for ${ss}`);
+     const as = await fetch(Ms, {
+       ...qs,
```

#### 1568. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16153` → after: `L16154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16154) · [Before (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16153)

```diff
-       signal: KF
+       signal: Ps
```

#### 1569. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16155-L16166` → after: `L16156-L16167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16156-L16167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16156-L16167) · [Before (L16155-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16155-L16166)

```diff
-     if (!sF.ok) {
-       const cF = await sF.text().catch((() => ""));
-       throw console.warn(`AI key request: ${FF} answered ${sF.status}`), new iF(function(FF, cF, IF) {
-         const KF = !("gemini" === FF && 429 === cF) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(IF);
-         return 401 === cF ? "badKey" : 404 !== cF && 400 !== cF || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(IF) ? 402 === cF || (400 === cF || 403 === cF || 42 … [truncated]
-       }(FF, sF.status, cF), function(FF) {
-         const cF = FF.headers.get("retry-after");
-         if (!cF) return;
-         const IF = Number(cF);
-         return Number.isFinite(IF) ? 1e3 * IF : Math.max(0, Date.parse(cF) - Date.now()) || void 0
-       }(sF), sF.status, function(FF, cF) {
-         let IF = FF;
+     if (!as.ok) {
+       const Ms = await as.text().catch((() => ""));
+       throw console.warn(`AI key request: ${ss} answered ${as.status}`), new gs(function(ss, Ms, qs) {
+         const Ps = !("gemini" === ss && 429 === Ms) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(qs);
+         return 401 === Ms ? "badKey" : 404 !== Ms && 400 !== Ms || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(qs) ? 402 === Ms || (400 === Ms || 403 === Ms || 42 … [truncated]
+       }(ss, as.status, Ms), function(ss) {
+         const Ms = ss.headers.get("retry-after");
+         if (!Ms) return;
+         const qs = Number(Ms);
+         return Number.isFinite(qs) ? 1e3 * qs : Math.max(0, Date.parse(Ms) - Date.now()) || void 0
+       }(as), as.status, function(ss, Ms) {
+         let qs = ss;
```

#### 1570. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16168-L16171` → after: `L16169-L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16169-L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16169-L16172) · [Before (L16168-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16168-L16171)

```diff
-           const cF = JSON.parse(FF),
-             KF = cF.error && "object" === typeof cF.error ? cF.error.message : void 0,
-             sF = [cF.error, KF, cF.message].find((FF => "string" === typeof FF));
-           IF = "string" === typeof sF ? sF : FF
+           const Ms = JSON.parse(ss),
+             Ps = Ms.error && "object" === typeof Ms.error ? Ms.error.message : void 0,
+             as = [Ms.error, Ps, Ms.message].find((ss => "string" === typeof ss));
+           qs = "string" === typeof as ? as : ss
```

#### 1571. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16173-L16185` → after: `L16174-L16186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16174-L16186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16174-L16186) · [Before (L16173-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16173-L16185)

```diff
-         const KF = cF.reduce(((FF, cF) => bF(FF, cF)), IF.replace(/\s+/g, " ").trim()).slice(0, 200);
-         return "" === KF ? void 0 : KF
-       }(cF, function(FF) {
-         const cF = [];
-         return new Headers(FF.headers).forEach(((FF, IF) => {
-           /authorization|key/i.test(IF) && cF.push(FF, FF.replace(/^Bearer\s+/i, ""))
-         })), cF.filter((FF => FF.length >= 6))
-       }(IF)))
-     }
-     return sF
-   }
-   async function VF(FF, cF, IF) {
-     const sF = (0, KF.j)(FF, cF);
+         const Ps = Ms.reduce(((ss, Ms) => vs(ss, Ms)), qs.replace(/\s+/g, " ").trim()).slice(0, 200);
+         return "" === Ps ? void 0 : Ps
+       }(Ms, function(ss) {
+         const Ms = [];
+         return new Headers(ss.headers).forEach(((ss, qs) => {
+           /authorization|key/i.test(qs) && Ms.push(ss, ss.replace(/^Bearer\s+/i, ""))
+         })), Ms.filter((ss => ss.length >= 6))
+       }(qs)))
+     }
+     return as
+   }
+   async function Gs(ss, Ms, qs) {
+     const as = (0, Ps.h)(ss, Ms);
```

#### 1572. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16187-L16190` → after: `L16188-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16188-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16188-L16191) · [Before (L16187-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16187-L16190)

```diff
-       return await IF(sF.signal)
-     } catch (AF) {
-       if (AF instanceof iF || null !== cF && void 0 !== cF && cF.aborted) throw AF;
-       throw sF.signal.aborted || console.warn("AI key request couldn't be read", AF), new iF(sF.signal.aborted ? "timeout" : "unreachable")
+       return await qs(as.signal)
+     } catch (Ys) {
+       if (Ys instanceof gs || null !== Ms && void 0 !== Ms && Ms.aborted) throw Ys;
+       throw as.signal.aborted || console.warn("AI key request couldn't be read", Ys), new gs(as.signal.aborted ? "timeout" : "unreachable")
```

#### 1573. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16192` → after: `L16193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16193) · [Before (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16192)

```diff
-       sF.clear()
+       as.clear()
```

#### 1574. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16196-L16198` → after: `L16197-L16199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16197-L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16197-L16199) · [Before (L16196-L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16196-L16198)

```diff
-   function tF(FF) {
-     let cF = FF.length;
-     const IF = FF.lastIndexOf("<tool_call"); - 1 === IF || FF.includes("</tool_call>", IF) || (cF = IF);
+   function Zs(ss) {
+     let Ms = ss.length;
+     const qs = ss.lastIndexOf("<tool_call"); - 1 === qs || ss.includes("</tool_call>", qs) || (Ms = qs);
```

#### 1575. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16202-L16204` → after: `L16203-L16205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16203-L16205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16203-L16205) · [Before (L16202-L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16202-L16204)

```diff
-       for (let sF = cF; sF < FF.length; sF++) {
-         const cF = FF[sF];
-         if (KF) "\\" === cF ? sF++ : '"' === cF && (KF = !1);
+       for (let as = Ms; as < ss.length; as++) {
+         const Ms = ss[as];
+         if (Ps) "\\" === Ms ? as++ : '"' === Ms && (Ps = !1);
```

#### 1576. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16207` → after: `L16208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16208) · [Before (L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16207)

```diff
-         else if ("}" === cF && (IF--, 0 === IF)) return sF + 1
+         else if ("}" === Ms && (qs--, 0 === qs)) return as + 1
```

#### 1577. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16220` → after: `L16221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/109.js#L16221) · [Before (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/109.js#L16220)

```diff
-       AoF: bF,
+       fFs: vs,
```
