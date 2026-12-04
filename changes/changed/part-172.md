# Changed — Bundle Modifications Report (Part 172 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `172 / 235` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 171](part-171.md) · [Part 173 →](part-173.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5915 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 5663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41207-L41210` → after: `L40596-L40599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40596-L40599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40596-L40599) · [Before (L41207-L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41207-L41210)

```diff
-       const sF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
-       return (null === sF || void 0 === sF ? void 0 : sF.rootName) !== eF.n ? null : {
-         rot: null !== (IF = sF.rot) && void 0 !== IF ? IF : 1,
-         half: (0, eF.g)(sF.rootName, sF.metaStr)
+       const as = null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta;
+       return (null === as || void 0 === as ? void 0 : as.rootName) !== cs.q ? null : {
+         rot: null !== (qs = as.rot) && void 0 !== qs ? qs : 1,
+         half: (0, cs.h)(as.rootName, as.metaStr)
```

#### 5664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41219` → after: `L40608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40608) · [Before (L41219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41219)

```diff
-       return null !== cF ? (0, eF.c)(eF.n, FF, cF) : 1 === FF ? eF.n : `${eF.n}|meta|rot${FF}`
+       return null !== Ms ? (0, cs.e)(cs.q, ss, Ms) : 1 === ss ? cs.q : `${cs.q}|meta|rot${ss}`
```

#### 5665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41222` → after: `L40611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40611) · [Before (L41222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41222)

```diff
-     function aF(FF, cF, IF, KF, sF) {
+     function ns(ss, Ms, qs, Ps, as) {
```

#### 5666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41226-L41228` → after: `L40615-L40617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40615-L40617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40615-L40617) · [Before (L41226-L41228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41226-L41228)

```diff
-       } = sF;
-       const [iF, bF] = (0, eF.j)(AF, uF), oF = CF(FF, cF + iF, IF, KF + bF);
-       return null !== oF && oF.rot === AF && oF.half === eF.r[uF]
+       } = as;
+       const [gs, vs] = (0, cs.o)(Ys, bs), Fs = Hs(ss, Ms + gs, qs, Ps + vs);
+       return null !== Fs && Fs.rot === Ys && Fs.half === cs.u[bs]
```

#### 5667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41230` → after: `L40619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40619) · [Before (L41230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41230)

```diff
-     var qF = IF(41416);
+     var Is = qs(41477);
```

#### 5668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41237` → after: `L40626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40626) · [Before (L41237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41237)

```diff
-         return "Stairs" === (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.model)
+         return "Stairs" === (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.model)
```

#### 5669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41242` → after: `L40631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40631) · [Before (L41242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41242)

```diff
-       shape(FF, cF, IF, sF, AF) {
+       shape(ss, Ms, qs, as, Ys) {
```

#### 5670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41244` → after: `L40633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40633) · [Before (L41244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41244)

```diff
-           iF = this.cornerAt(FF, cF, IF, sF, uF),
+           gs = this.cornerAt(ss, Ms, qs, as, bs),
```

#### 5671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41246` → after: `L40635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40635) · [Before (L41246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41246)

```diff
-         return (0, KF.k)(`${KF.g[AF].meta.rootName}|meta|rot${uF.rot}|${oF}${null===iF?"":`|${iF}`}`)
+         return (0, Ps.m)(`${Ps.i[Ys].meta.rootName}|meta|rot${bs.rot}|${Fs}${null===gs?"":`|${gs}`}`)
```

#### 5672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41252` → after: `L40641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40641) · [Before (L41252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41252)

```diff
-         } = KF.g[FF].meta;
+         } = Ps.i[ss].meta;
```

#### 5673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41259-L41260` → after: `L40648-L40649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40648-L40649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40648-L40649) · [Before (L41259-L41260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41259-L41260)

```diff
-         const sF = FF(cF, IF, KF);
-         return this.handles(sF) ? this.stairsOf(sF) : null
+         const as = ss(Ms, qs, Ps);
+         return this.handles(as) ? this.stairsOf(as) : null
```

#### 5674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41262` → after: `L40651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40651) · [Before (L41262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41262)

```diff
-       cornerAt(FF, cF, IF, KF, sF) {
+       cornerAt(ss, Ms, qs, Ps, as) {
```

#### 5675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41266` → after: `L40655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40655) · [Before (L41266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41266)

```diff
-         } = sF;
+         } = as;
```

#### 5676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41268-L41269` → after: `L40657-L40658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40657-L40658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40657-L40658) · [Before (L41268-L41269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41268-L41269)

```diff
-           bF = sF => {
-             let [iF, bF] = sF;
+           vs = as => {
+             let [gs, vs] = as;
```

#### 5677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41287` → after: `L40676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40676) · [Before (L41287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41287)

```diff
-         this.reshapeOffsets = AF, this.rootIds = new Set(sF.f.map((FF => (0, KF.k)(FF))))
+         this.reshapeOffsets = Ys, this.rootIds = new Set(as.j.map((ss => (0, Ps.m)(ss))))
```

#### 5678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41291` → after: `L40680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40680) · [Before (L41291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41291)

```diff
-         const IF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
+         const qs = null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta;
```

#### 5679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41298` → after: `L40687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40687) · [Before (L41298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41298)

```diff
-         return KF.g[FF].meta.rootName === sF.n ? null : sF.n
+         return Ps.i[ss].meta.rootName === as.o ? null : as.o
```

#### 5680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41305` → after: `L40694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40694) · [Before (L41305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41305)

```diff
-         } = KF.g[uF].meta;
+         } = Ps.i[bs].meta;
```

#### 5681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41307` → after: `L40696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40696) · [Before (L41307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41307)

```diff
-         return sF.y[oF].forEach(((sF, uF) => {
+         return as.s[Fs].forEach(((as, bs) => {
```

#### 5682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41309-L41310` → after: `L40698-L40699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40698-L40699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40698-L40699) · [Before (L41309-L41310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41309-L41310)

```diff
-           let [GF, kF, QF] = sF;
-           const YF = null === (bF = KF.g[FF(cF + GF, IF + kF, AF + QF)]) || void 0 === bF ? void 0 : bF.meta;
+           let [Xs, ds, os] = as;
+           const Bs = null === (vs = Ps.i[ss(Ms + Xs, qs + ds, Ys + os)]) || void 0 === vs ? void 0 : vs.meta;
```

#### 5683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41312` → after: `L40701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40701) · [Before (L41312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41312)

```diff
-         })), (0, KF.k)((0, sF.d)(bF, oF, rF))
+         })), (0, Ps.m)((0, as.i)(vs, Fs, zs))
```

#### 5684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41314` → after: `L40703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40703) · [Before (L41314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41314)

```diff
-     }, ...uF.c.map((FF => new iF.d(FF))), new class {
+     }, ...bs.d.map((ss => new gs.d(ss))), new class {
```

#### 5685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41320` → after: `L40709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40709) · [Before (L41320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41320)

```diff
-         return SF.has(cF) || cF === YF.h
+         return ts.has(Ms) || Ms === Bs.i
```

#### 5686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41324` → after: `L40713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40713) · [Before (L41324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41324)

```diff
-         return VF.has(cF) || tF.has(cF) || cF === BF || cF === YF.h || void 0 !== YF.b[cF]
+         return Gs.has(Ms) || Zs.has(Ms) || Ms === is || Ms === Bs.i || void 0 !== Bs.d[Ms]
```

#### 5687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41326` → after: `L40715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40715) · [Before (L41326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41326)

```diff
-       shape(FF, cF, IF, sF, AF, uF) {
+       shape(ss, Ms, qs, as, Ys, bs) {
```

#### 5688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41330-L41341` → after: `L40719-L40730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40719-L40730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40719-L40730) · [Before (L41330-L41341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41330-L41341)

```diff
-         } = KF.g[AF].meta;
-         return iF === YF.h ? uF ? AF : function(FF, cF, IF, sF, AF) {
-           const [uF, iF] = YF.f[AF - 1];
-           for (let bF = 1; bF <= YF.P; bF++) {
-             const [oF, rF] = [cF - uF * bF, sF - iF * bF], GF = FF(oF, IF, rF);
-             if (pF(GF) === YF.h && KF.g[GF].meta.rot === AF && zF(cF, IF, sF, oF, rF)) return (0, KF.k)((0, YF.kb)(AF, !fF(GF)))
-           }
-           return (0, KF.k)((0, YF.kb)(AF, !1))
-         }(FF, cF, IF, sF, bF) : (0, KF.k)((0, YF.W)(iF, bF, function(FF, cF, IF, sF, AF) {
-           const [uF, iF] = YF.f[AF - 1], bF = (AF, uF) => function(FF, cF, IF) {
-             var sF;
-             const AF = null === (sF = KF.g[FF]) || void 0 === sF ? void 0 : sF.meta;
+         } = Ps.i[Ys].meta;
+         return gs === Bs.i ? bs ? Ys : function(ss, Ms, qs, as, Ys) {
+           const [bs, gs] = Bs.g[Ys - 1];
+           for (let vs = 1; vs <= Bs.E; vs++) {
+             const [Fs, zs] = [Ms - bs * vs, as - gs * vs], Xs = ss(Fs, qs, zs);
+             if (Qs(Xs) === Bs.i && Ps.i[Xs].meta.rot === Ys && Os(Ms, qs, as, Fs, zs)) return (0, Ps.m)((0, Bs.X)(Ys, !Ws(Xs)))
+           }
+           return (0, Ps.m)((0, Bs.X)(Ys, !1))
+         }(ss, Ms, qs, as, vs) : (0, Ps.m)((0, Bs.I)(gs, vs, function(ss, Ms, qs, as, Ys) {
+           const [bs, gs] = Bs.g[Ys - 1], vs = (Ys, bs) => function(ss, Ms, qs) {
+             var as;
+             const Ys = null === (as = Ps.i[ss]) || void 0 === as ? void 0 : as.meta;
```

#### 5689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41346` → after: `L40735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40735) · [Before (L41346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41346)

```diff
-             const [bF, oF] = YF.f[AF.rot - 1];
+             const [vs, Fs] = Bs.g[Ys.rot - 1];
```

#### 5690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41349-L41352` → after: `L40738-L40741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40738-L40741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40738-L40741) · [Before (L41349-L41352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41349-L41352)

```diff
-             const rF = KF.g[FF].name;
-             return (uF === BF ? (0, YF.gb)(rF, bF, oF) : uF === JF ? [(0, YF.Y)(rF, bF, oF)] : []).some((FF => {
-               let [KF, sF] = FF;
-               return KF === -cF && sF === -IF
+             const zs = Ps.i[ss].name;
+             return (bs === is ? (0, Bs.V)(zs, vs, Fs) : bs === Ds ? [(0, Bs.K)(zs, vs, Fs)] : []).some((ss => {
+               let [Ps, as] = ss;
+               return Ps === -Ms && as === -qs
```

#### 5691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41354` → after: `L40743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40743) · [Before (L41354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41354)

```diff
-           }(FF(cF + AF, IF, sF + uF), AF, uF), oF = FF(cF - uF, IF, sF - iF), rF = pF(oF) === BF && KF.g[oF].meta.rot === AF, GF = 1 === YF.b[pF(FF(cF, IF - 1, sF))] || -1 === YF.b[pF(FF(cF, IF + 1, sF))];
+           }(ss(Ms + Ys, qs, as + bs), Ys, bs), Fs = ss(Ms - bs, qs, as - gs), zs = Qs(Fs) === is && Ps.i[Fs].meta.rot === Ys, Xs = 1 === Bs.d[Qs(ss(Ms, qs - 1, as))] || -1 === Bs.d[Qs(ss(Ms, qs + 1, as))];
```

#### 5692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41360` → after: `L40749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40749) · [Before (L41360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41360)

```diff
-         }(FF, cF, IF, sF, bF)))
+         }(ss, Ms, qs, as, vs)))
```

#### 5693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41364` → after: `L40753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40753) · [Before (L41364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41364)

```diff
-         this.reshapeOffsets = DF, this.rootId = (0, KF.k)(eF.n)
+         this.reshapeOffsets = Ss, this.rootId = (0, Ps.m)(cs.q)
```

#### 5694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41368` → after: `L40757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40757) · [Before (L41368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41368)

```diff
-         return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootId) === this.rootId
+         return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootId) === this.rootId
```

#### 5695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41373` → after: `L40762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40762) · [Before (L41373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41373)

```diff
-       shape(FF, cF, IF, sF, AF, uF, iF) {
+       shape(ss, Ms, qs, as, Ys, bs, gs) {
```

#### 5696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41375` → after: `L40764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40764) · [Before (L41375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41375)

```diff
-         return uF ? (0, KF.k)(xF(bF.rot, this.reshapedHalf(FF, cF, IF, sF, bF))) : (0, KF.k)(xF(bF.rot, iF ? null : this.placedHalf(FF, cF, IF, sF, bF.rot)))
+         return bs ? (0, Ps.m)(Ks(vs.rot, this.reshapedHalf(ss, Ms, qs, as, vs))) : (0, Ps.m)(Ks(vs.rot, gs ? null : this.placedHalf(ss, Ms, qs, as, vs.rot)))
```

#### 5697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41377-L41378` → after: `L40766-L40767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40766-L40767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40766-L40767) · [Before (L41377-L41378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41377-L41378)

```diff
-       placedHalf(FF, cF, IF, KF, sF) {
-         const [AF, uF] = MF.d[sF];
+       placedHalf(ss, Ms, qs, Ps, as) {
+         const [Ys, bs] = Es.b[as];
```

#### 5698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41386` → after: `L40775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40775) · [Before (L41386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41386)

```diff
-           if (null !== GF && GF.rot === sF && (null === GF.half || !aF(FF, oF, IF, rF, GF))) return iF
+           if (null !== Xs && Xs.rot === as && (null === Xs.half || !ns(ss, Fs, qs, zs, Xs))) return gs
```

#### 5699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41390-L41391` → after: `L40779-L40780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40779-L40780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40779-L40780) · [Before (L41390-L41391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41390-L41391)

```diff
-       reshapedHalf(FF, cF, IF, KF, sF) {
-         if (null !== sF.half && aF(FF, cF, IF, KF, sF)) return sF.half;
+       reshapedHalf(ss, Ms, qs, Ps, as) {
+         if (null !== as.half && ns(ss, Ms, qs, Ps, as)) return as.half;
```

#### 5700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41393-L41394` → after: `L40782-L40783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40782-L40783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40782-L40783) · [Before (L41393-L41394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41393-L41394)

```diff
-           const [uF, iF] = (0, eF.j)(sF.rot, AF), bF = CF(FF, cF + uF, IF, KF + iF);
-           if (null !== bF && bF.rot === sF.rot && bF.half === eF.r[AF]) return AF
+           const [bs, gs] = (0, cs.o)(as.rot, Ys), vs = Hs(ss, Ms + bs, qs, Ps + gs);
+           if (null !== vs && vs.rot === as.rot && vs.half === cs.u[Ys]) return Ys
```

#### 5701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41400` → after: `L40789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40789) · [Before (L41400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41400)

```diff
-     function TF(FF, cF, IF, KF, sF) {
+     function xs(ss, Ms, qs, Ps, as) {
```

#### 5702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41404-L41405` → after: `L40793-L40794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40793-L40794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40793-L40794) · [Before (L41404-L41405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41404-L41405)

```diff
-         if (iF.handles(sF)) return iF.shape(FF, cF, IF, KF, sF, AF, uF);
-       return sF
+         if (gs.handles(as)) return gs.shape(ss, Ms, qs, Ps, as, Ys, bs);
+       return as
```

#### 5703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41411` → after: `L40800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40800) · [Before (L41411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41411)

```diff
-         if (KF.handles(FF)) return null !== (cF = null === (IF = KF.placedBy) || void 0 === IF ? void 0 : IF.call(KF, FF)) && void 0 !== cF ? cF : null
+         if (Ps.handles(ss)) return null !== (Ms = null === (qs = Ps.placedBy) || void 0 === qs ? void 0 : qs.call(Ps, ss)) && void 0 !== Ms ? Ms : null
```

#### 5704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41416` → after: `L40805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40805) · [Before (L41416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41416)

```diff
-   41416: (FF, cF, IF) => {
+   41477: (ss, Ms, qs) => {
```

#### 5705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41419-L41420` → after: `L40808-L40809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40808-L40809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40808-L40809) · [Before (L41419-L41420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41419-L41420)

```diff
-       d: () => tF,
-       h: () => VF
+       g: () => Zs,
+       k: () => Gs
```

#### 5706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41422-L41429` → after: `L40811-L40818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40811-L40818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40811-L40818) · [Before (L41422-L41429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41422-L41429)

```diff
-     var KF = IF(11284),
-       sF = IF(11308),
-       AF = IF(11373),
-       uF = IF(41425),
-       iF = IF(11370);
-     const bF = (0, uF.G)("pipe"),
-       oF = (0, uF.G)("tank"),
-       rF = (0, uF.G)("port"),
+     var Ps = qs(11282),
+       as = qs(11308),
+       Ys = qs(11363),
+       bs = qs(41480),
+       gs = qs(11354);
+     const vs = (0, bs.T)("pipe"),
+       Fs = (0, bs.T)("tank"),
+       zs = (0, bs.T)("port"),
```

#### 5707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41433` → after: `L40822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40822) · [Before (L41433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41433)

```diff
-       const KF = new Set([AF.e, AF.c, GF, ...cF, ...IF, ...FF ? [uF.i] : []]);
+       const Ps = new Set([Ys.e, Ys.b, Xs, ...Ms, ...qs, ...ss ? [bs.p] : []]);
```

#### 5708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41440-L41441` → after: `L40829-L40830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40829-L40830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40829-L40830) · [Before (L41440-L41441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41440-L41441)

```diff
-         water: kF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uF.b]),
-         cryo: kF(!1, [uF.b], [])
+         water: ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bs.d]),
+         cryo: ds(!1, [bs.d], [])
```

#### 5709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41452` → after: `L40841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40841) · [Before (L41452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41452)

```diff
-       BF = sF.e.map((FF => zF[FF])),
+       is = as.g.map((ss => Os[ss])),
```

#### 5710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41455-L41457` → after: `L40844-L40846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40844-L40846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40844-L40846) · [Before (L41455-L41457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41455-L41457)

```diff
-         return uF.r.findIndex((FF => {
-           let [sF, AF, uF] = FF;
-           return sF === cF && AF === IF && uF === KF
+         return bs.D.findIndex((ss => {
+           let [as, Ys, bs] = ss;
+           return as === Ms && Ys === qs && bs === Ps
```

#### 5711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41463-L41464` → after: `L40852-L40853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40852-L40853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40852-L40853) · [Before (L41463-L41464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41463-L41464)

```diff
-       const IF = KF.g[FF],
-         sF = null === IF || void 0 === IF ? void 0 : IF.meta.rootName,
+       const qs = Ps.i[ss],
+         as = null === qs || void 0 === qs ? void 0 : qs.meta.rootName,
```

#### 5712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41466-L41471` → after: `L40855-L40860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40855-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40855-L40860) · [Before (L41466-L41471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41466-L41471)

```diff
-       if (!sF || !kF.roots.has(sF)) return null;
-       if ((0, AF.h)(sF)) return (0, uF.C)(IF.name) === cF ? bF : null;
-       if (sF === uF.i) return oF;
-       if (sF === GF) return IF.name.endsWith("|Water") ? rF : null;
-       const [YF, zF] = iF.f[(IF.meta.rot || 1) - 1];
-       return (0, uF.G)(kF.makers.has(sF) ? "maker" : "user", [-YF, 0, -zF])
+       if (!as || !ds.roots.has(as)) return null;
+       if ((0, Ys.k)(as)) return (0, bs.S)(qs.name) === Ms ? vs : null;
+       if (as === bs.p) return Fs;
+       if (as === Xs) return qs.name.endsWith("|Water") ? zs : null;
+       const [Bs, Os] = gs.g[(qs.meta.rot || 1) - 1];
+       return (0, bs.T)(ds.makers.has(as) ? "maker" : "user", [-Bs, 0, -Os])
```

#### 5713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41474` → after: `L40863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40863) · [Before (L41474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41474)

```diff
-     function VF(FF, cF, IF, sF) {
+     function Gs(ss, Ms, qs, as) {
```

#### 5714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41482` → after: `L40871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40871) · [Before (L41482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41482)

```diff
-         const BF = FF(cF + QF, IF + YF, sF + zF),
+         const is = ss(Ms + os, qs + Bs, as + Os),
```

#### 5715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41484` → after: `L40873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40873) · [Before (L41484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41484)

```diff
-         return null !== VF && iF.has(null !== (GF = null === (kF = KF.g[BF]) || void 0 === kF ? void 0 : kF.meta.rootName) && void 0 !== GF ? GF : "") && !(0, uF.I)(bF, VF, JF[rF])
+         return null !== Gs && gs.has(null !== (Xs = null === (ds = Ps.i[is]) || void 0 === ds ? void 0 : ds.meta.rootName) && void 0 !== Xs ? Xs : "") && !(0, bs.U)(vs, Gs, Ds[zs])
```

#### 5716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41489-L41490` → after: `L40878-L40879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40878-L40879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40878-L40879) · [Before (L41489-L41490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41489-L41490)

```diff
-       const cF = KF.g[FF];
-       return cF ? (0, uF.C)(cF.name) : null
+       const Ms = Ps.i[ss];
+       return Ms ? (0, bs.S)(Ms.name) : null
```

#### 5717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41499-L41500` → after: `L40888-L40889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40888-L40889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40888-L40889) · [Before (L41499-L41500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41499-L41500)

```diff
-             for (const IF of [!1, !0]) RF.set((0, AF.j)(FF, cF, IF), {
-               HQ: FF,
+             for (const qs of [!1, !0]) Us.set((0, Ys.n)(ss, Ms, qs), {
+               Eo: ss,
```

#### 5718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41508-L41509` → after: `L40897-L40898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40897-L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40897-L40898) · [Before (L41508-L41509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41508-L41509)

```diff
-       length: AF.f + 1
-     }, ((FF, cF) => [(0, AF.n)(cF), cF])));
+       length: Ys.h + 1
+     }, ((ss, Ms) => [(0, Ys.p)(Ms), Ms])));
```

#### 5719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41511` → after: `L40900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40900) · [Before (L41511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41511)

```diff
-     function MF(FF, cF, IF, sF, AF, uF) {
+     function Es(ss, Ms, qs, as, Ys, bs) {
```

#### 5720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41516` → after: `L40905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40905) · [Before (L41516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41516)

```diff
-         const zF = null !== (oF = null === (rF = KF.g[FF(cF + kF, IF + QF, sF + YF)]) || void 0 === rF ? void 0 : rF.name) && void 0 !== oF ? oF : "",
+         const Os = null !== (Fs = null === (zs = Ps.i[ss(Ms + ds, qs + os, as + Bs)]) || void 0 === zs ? void 0 : zs.name) && void 0 !== Fs ? Fs : "",
```

#### 5721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41518` → after: `L40907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40907) · [Before (L41518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41518)

```diff
-         return BF ? BF.HQ === AF && BF.full : (null !== (GF = function(FF) {
+         return is ? is.Eo === Ys && is.full : (null !== (Xs = function(ss) {
```

#### 5722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41520-L41521` → after: `L40909-L40910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40909-L40910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40909-L40910) · [Before (L41520-L41521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41520-L41521)

```diff
-           return null !== (cF = fF.get(FF)) && void 0 !== cF ? cF : null
-         }(zF)) && void 0 !== GF ? GF : 0) > 0
+           return null !== (Ms = Ws.get(ss)) && void 0 !== Ms ? Ms : null
+         }(Os)) && void 0 !== Xs ? Xs : 0) > 0
```

#### 5723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41533` → after: `L40922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40922) · [Before (L41533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41533)

```diff
-         return YF.has(null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : "")
+         return Bs.has(null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : "")
```

#### 5724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41537` → after: `L40926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40926) · [Before (L41537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41537)

```diff
-         return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootName) === AF.c ? AF.e : null
+         return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootName) === Ys.b ? Ys.e : null
```

#### 5725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41539` → after: `L40928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40928) · [Before (L41539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41539)

```diff
-       shape(FF, cF, IF, sF, iF, oF) {
+       shape(ss, Ms, qs, as, gs, Fs) {
```

#### 5726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41541-L41544` → after: `L40930-L40933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40930-L40933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40930-L40933) · [Before (L41541-L41544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41541-L41544)

```diff
-         const QF = null !== (rF = null === (GF = KF.g[iF]) || void 0 === GF ? void 0 : GF.name) && void 0 !== rF ? rF : "",
-           YF = oF || QF !== AF.e ? null !== (kF = (0, uF.C)(QF)) && void 0 !== kF ? kF : "water" : function(FF, cF, IF, KF) {
-             return BF.some(((sF, AF) => {
-               let [iF, oF, rF] = sF;
+         const os = null !== (zs = null === (Xs = Ps.i[gs]) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== zs ? zs : "",
+           Bs = Fs || os !== Ys.e ? null !== (ds = (0, bs.S)(os)) && void 0 !== ds ? ds : "water" : function(ss, Ms, qs, Ps) {
+             return is.some(((as, Ys) => {
+               let [gs, Fs, zs] = as;
```

#### 5727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41546` → after: `L40935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40935) · [Before (L41546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41546)

```diff
-               return null !== GF && "port" !== GF.kind && (0, uF.I)(bF, GF, JF[AF])
+               return null !== Xs && "port" !== Xs.kind && (0, bs.U)(vs, Xs, Ds[Ys])
```

#### 5728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41548` → after: `L40937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40937) · [Before (L41548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41548)

```diff
-           }(FF, cF, IF, sF),
+           }(ss, Ms, qs, as),
```

#### 5729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41550` → after: `L40939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40939) · [Before (L41550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41550)

```diff
-             let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+             let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
```

#### 5730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41554-L41555` → after: `L40943-L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40943-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40943-L40944) · [Before (L41554-L41555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41554-L41555)

```diff
-               const QF = SF(FF(cF + rF, IF + GF, KF + kF), sF);
-               QF && (0, uF.I)(bF, QF, JF[oF]) && (AF |= 1 << oF)
+               const os = ts(ss(Ms + zs, qs + Xs, Ps + ds), as);
+               os && (0, bs.U)(vs, os, Ds[Fs]) && (Ys |= 1 << Fs)
```

#### 5731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41557` → after: `L40946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40946) · [Before (L41557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41557)

```diff
-           }(FF, cF, IF, sF, YF),
+           }(ss, Ms, qs, as, Bs),
```

#### 5732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41561-L41562` → after: `L40950-L40951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40950-L40951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40950-L40951) · [Before (L41561-L41562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41561-L41562)

```diff
-           }(QF) : MF(FF, cF, IF, sF, YF, zF);
-         return (0, KF.k)((0, AF.j)(YF, zF, VF))
+           }(os) : Es(ss, Ms, qs, as, Bs, Os);
+         return (0, Ps.m)((0, Ys.n)(Bs, Os, Gs))
```

#### 5733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41566` → after: `L40955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40955) · [Before (L41566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41566)

```diff
-   41444: (FF, cF, IF) => {
+   41497: (ss, Ms, qs) => {
```

#### 5734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41568-L41569` → after: `L40957-L40958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40957-L40958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40957-L40958) · [Before (L41568-L41569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41568-L41569)

```diff
-       b: () => iF,
-       f: () => bF
+       e: () => gs,
+       h: () => vs
```

#### 5735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41572-L41573` → after: `L40961-L40962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40961-L40962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40961-L40962) · [Before (L41572-L41573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41572-L41573)

```diff
-       sF = IF.n(KF),
-       AF = IF(41450),
+       as = qs.n(Ps),
+       Ys = qs(41503),
```

#### 5736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41584-L41585` → after: `L40973-L40974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40973-L40974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40973-L40974) · [Before (L41584-L41585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41584-L41585)

```diff
-         PD: function(FF, cF) {},
-         jU: null,
+         WE: function(ss, Ms) {},
+         Gy: null,
```

#### 5737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41588` → after: `L40977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40977) · [Before (L41588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41588)

```diff
-             const cF = FF.dD.qE("collideEntitiesProjectile");
+             const Ms = ss.pE.cV("collideEntitiesProjectile");
```

#### 5738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41600-L41603` → after: `L40989-L40992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40989-L40992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40989-L40992) · [Before (L41600-L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41600-L41603)

```diff
-         AF = FF.dD.P_(cF),
-         uF = FF.dD.fFF(cF),
-         iF = [AF.Hk.base[0] + uF.width / 2, AF.Hk.base[1] + uF.height / 2, AF.Hk.base[2] + uF.width / 2];
-       sF().add(iF, iF, null !== (IF = uF.rQ) && void 0 !== IF ? IF : FF.rQ), GF(FF, FF.dD.getState(cF, "collideEntitiesProjectile"), KF, iF)
+         Ys = ss.pE.j_(Ms),
+         bs = ss.pE.Iss(Ms),
+         gs = [Ys.Od.base[0] + bs.width / 2, Ys.Od.base[1] + bs.height / 2, Ys.Od.base[2] + bs.width / 2];
+       as().add(gs, gs, null !== (qs = bs.Cd) && void 0 !== qs ? qs : ss.Cd), Xs(ss, ss.pE.getState(Ms, "collideEntitiesProjectile"), Ps, gs)
```

#### 5739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41605` → after: `L40994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40994) · [Before (L41605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41605)

```diff
-     const oF = sF().create(),
+     const Fs = as().create(),
```

#### 5740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41609-L41612` → after: `L40998-L41001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40998-L41001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40998-L41001) · [Before (L41609-L41612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41609-L41612)

```diff
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.dD.VV(cF.TE);
-       if (null === cF._lastPos) return void(cF._lastPos = sF().clone(KF));
-       sF().sub(oF, KF, cF._lastPos);
-       const AF = sF().length(oF);
+       let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.pE.wG(Ms.KV);
+       if (null === Ms._lastPos) return void(Ms._lastPos = as().clone(Ps));
+       as().sub(Fs, Ps, Ms._lastPos);
+       const Ys = as().length(Fs);
```

#### 5741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41614-L41619` → after: `L41003-L41008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41003-L41008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41003-L41008) · [Before (L41614-L41619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41614-L41619)

```diff
-       for (let sF = 0; sF < rF.length; sF++) {
-         const KF = IF[sF];
-         if (!FF.dD.lKF(KF.TE, "collideEntities")) continue;
-         if (!KF.gAF) continue;
-         const GF = uF().distance(cF._lastPos, oF, rF[sF]);
-         if (iF = cF._lastPos, bF = rF[sF], (iF[0] >= bF[0][0] && iF[0] <= bF[1][0] && iF[1] >= bF[0][1] && iF[1] <= bF[1][1] && iF[2] >= bF[0][2] && iF[2] <= bF[1][2] || Math.abs(GF) <= AF) && (cF.callback(KF.TE), !FF.dD.lKF(cF.TE, "collideEntitiesProjectile"))) break
+       for (let as = 0; as < zs.length; as++) {
+         const Ps = qs[as];
+         if (!ss.pE.Pas(Ps.KV, "collideEntities")) continue;
+         if (!Ps.Qbs) continue;
+         const Xs = bs().distance(Ms._lastPos, Fs, zs[as]);
+         if (gs = Ms._lastPos, vs = zs[as], (gs[0] >= vs[0][0] && gs[0] <= vs[1][0] && gs[1] >= vs[0][1] && gs[1] <= vs[1][1] && gs[2] >= vs[0][2] && gs[2] <= vs[1][2] || Math.abs(Xs) <= Ys) && (Ms.callback(Ps.KV), !ss.pE.Pas(Ms.KV, "collideEntitiesProjectile"))) break
```

#### 5742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41622` → after: `L41011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41011) · [Before (L41622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41622)

```diff
-       sF().copy(cF._lastPos, KF)
+       as().copy(Ms._lastPos, Ps)
```

#### 5743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41626` → after: `L41015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41015) · [Before (L41626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41626)

```diff
-       const cF = FF.dD.qE("collideEntities");
+       const Ms = ss.pE.cV("collideEntities");
```

#### 5744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41629-L41631` → after: `L41018-L41020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41018-L41020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41018-L41020) · [Before (L41629-L41631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41629-L41631)

```diff
-         const uF = FF.dD.fFF(cF[AF].TE),
-           iF = cF[AF].wAF / 2,
-           bF = cF[AF].EAF / 2;
+         const bs = ss.pE.Iss(Ms[Ys].KV),
+           gs = Ms[Ys].Zbs / 2,
+           vs = Ms[Ys].Ubs / 2;
```

#### 5745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41633-L41635` → after: `L41022-L41024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41022-L41024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41022-L41024) · [Before (L41633-L41635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41633-L41635)

```diff
-           [uF.CAF[0] - iF, uF.CAF[1] - bF, uF.CAF[2] - iF],
-           [uF.CAF[3] + iF, uF.CAF[4] + bF, uF.CAF[5] + iF]
-         ], sF().add(rF[AF][0], rF[AF][0], null !== (IF = uF.rQ) && void 0 !== IF ? IF : FF.rQ), sF().add(rF[AF][1], rF[AF][1], null !== (KF = uF.rQ) && void 0 !== KF ? KF : FF.rQ)
+           [bs.Mbs[0] - gs, bs.Mbs[1] - vs, bs.Mbs[2] - gs],
+           [bs.Mbs[3] + gs, bs.Mbs[4] + vs, bs.Mbs[5] + gs]
+         ], as().add(zs[Ys][0], zs[Ys][0], null !== (qs = bs.Cd) && void 0 !== qs ? qs : ss.Cd), as().add(zs[Ys][1], zs[Ys][1], null !== (Ps = bs.Cd) && void 0 !== Ps ? Ps : ss.Cd)
```

#### 5746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41640` → after: `L41029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41029) · [Before (L41640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41640)

```diff
-   40672: (FF, cF, IF) => {
+   40728: (ss, Ms, qs) => {
```

#### 5747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41643` → after: `L41032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41032) · [Before (L41643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41643)

```diff
-       f: () => rF
+       g: () => zs
```

#### 5748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41645-L41647` → after: `L41034-L41036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41034-L41036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41034-L41036) · [Before (L41645-L41647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41645-L41647)

```diff
-     var KF = IF(40662),
-       sF = IF(8275),
-       AF = IF(8270);
+     var Ps = qs(40707),
+       as = qs(8162),
+       Ys = qs(8157);
```

#### 5749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41650-L41651` → after: `L41039-L41040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41039-L41040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41039-L41040) · [Before (L41650-L41651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41650-L41651)

```diff
-         this.TE = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
-           type: sF.n.DEFAULT,
+         this.KV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: as.q.DEFAULT,
```

#### 5750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41657` → after: `L41046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41046) · [Before (L41657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41657)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = sF.m.NORMAL, this.movementTypeLastTick = sF.m.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = as.m.NORMAL, this.movementTypeLastTick = as.m.NORMAL, this. … [truncated]
```

#### 5751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41666` → after: `L41055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41055) · [Before (L41666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41666)

```diff
-         return this.Nk.dD.P_(this.TE).atRestY() < 0
+         return this.Wd.pE.j_(this.KV).atRestY() < 0
```

#### 5752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41672` → after: `L41061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41061) · [Before (L41672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41672)

```diff
-         return (0, KF.i)(this.Nk, this.TE, !1)
+         return (0, Ps.c)(this.Wd, this.KV, !1)
```

#### 5753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41675` → after: `L41064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41064) · [Before (L41675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41675)

```diff
-         return FF === sF.m.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
+         return ss === as.m.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 5754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41678` → after: `L41067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41067) · [Before (L41678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41678)

```diff
-         FF === sF.m.GLIDING ? this.hitWhilstGliding = cF : this.hitWhilstFloating = cF
+         ss === as.m.GLIDING ? this.hitWhilstGliding = Ms : this.hitWhilstFloating = Ms
```

#### 5755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41684` → after: `L41073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41073) · [Before (L41684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41684)

```diff
-       const cF = FF.dD.csF(FF.lN);
+       const Ms = ss.pE.Zas(ss.iN);
```

#### 5756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41693-L41694` → after: `L41082-L41083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41082-L41083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41082-L41083) · [Before (L41693-L41694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41693-L41694)

```diff
-         PD: (cF, IF) => {
-           IF.Nk = FF, iF = IF.isInCobweb, bF = IF.isInFluid
+         WE: (Ms, qs) => {
+           qs.Wd = ss, gs = qs.isInCobweb, vs = qs.isInFluid
```

#### 5757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41696` → after: `L41085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41085) · [Before (L41696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41696)

```diff
-         jU: null,
+         Gy: null,
```

#### 5758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41701` → after: `L41090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41090) · [Before (L41701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41701)

```diff
-   40162: (FF, cF, IF) => {
+   40175: (ss, Ms, qs) => {
```

#### 5759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41703` → after: `L41092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41092) · [Before (L41703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41703)

```diff
-       c: () => KF
+       b: () => Ps
```

#### 5760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41737` → after: `L41126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41126) · [Before (L41737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41737)

```diff
-   40796: (FF, cF, IF) => {
+   40845: (ss, Ms, qs) => {
```

#### 5761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41742` → after: `L41129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41129) · [Before (L41742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41742)

```diff
-       g: () => uF,
+       f: () => bs,
```

#### 5762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41744-L41745` → after: `L41131-L41134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41131-L41134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41131-L41134) · [Before (L41744-L41745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41744-L41745)

```diff
-       k: () => GF,
-       o: () => rF,
+       j: () => Xs,
+       l: () => zs,
+       p: () => vs,
+       q: () => ds,
```

#### 5763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41747` → after: `L41136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41136) · [Before (L41747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41747)

```diff
-       w: () => kF
+       t: () => Bs
```

#### 5764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41749-L41751` → after: `L41138-L41140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41138-L41140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41138-L41140) · [Before (L41749-L41751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41749-L41751)

```diff
-     var KF = IF(879),
-       sF = IF(11284),
-       AF = IF(40804);
+     var Ps = qs(902),
+       as = qs(11282),
+       Ys = qs(40851);
```

#### 5765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41754` → after: `L41143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41143) · [Before (L41754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41754)

```diff
-       return null !== cF && void 0 !== cF ? cF : FF ? 0 : KF.g.ezBridgeGrowMs
+       return null !== Ms && void 0 !== Ms ? Ms : ss ? 0 : Ps.f.ezBridgeGrowMs
```

#### 5766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41763` → after: `L41152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41152) · [Before (L41763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41763)

```diff
-     function bF(FF, cF, IF, KF, sF) {
+     function vs(ss, Ms, qs, Ps, as) {
```

#### 5767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41765` → after: `L41154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41154) · [Before (L41765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41765)

```diff
-         if (sF) {
+         if (as) {
```

#### 5768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41768` → after: `L41157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41157) · [Before (L41768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41768)

```diff
-           if (AF * (sF[0] - FF) + bF * (sF[2] - IF) <= 0) continue
+           if (Ys * (as[0] - ss) + vs * (as[2] - qs) <= 0) continue
```

#### 5769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41779-L41780` → after: `L41168-L41169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41168-L41169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41168-L41169) · [Before (L41779-L41780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41779-L41780)

```diff
-       const cF = sF.g[FF];
-       return !!cF && (!(FF in AF.h) && (cF.model ? "Slab" === cF.model : !cF.twoDBlockItem))
+       const Ms = as.i[ss];
+       return !!Ms && (!(ss in Ys.g) && (Ms.model ? "Slab" === Ms.model : !Ms.twoDBlockItem))
```

#### 5770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41786-L41787` → after: `L41175-L41176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41175-L41176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41175-L41176) · [Before (L41786-L41787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41786-L41787)

```diff
-       const sF = Math.min(1, Math.max(0, (IF - FF) / KF));
-       return oF + (rF - oF) * sF
+       const as = Math.min(1, Math.max(0, (qs - ss) / Ps));
+       return Fs + (zs - Fs) * as
```

#### 5771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41792` → after: `L41181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41181) · [Before (L41792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41792)

```diff
-       return QF(cF.startedAtMs, cF.endsAtMs, IF) >= KF ? cF : FF
+       return os(Ms.startedAtMs, Ms.endsAtMs, qs) >= Ps ? Ms : ss
```

#### 5772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41797-L41800` → after: `L41186-L41189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41186-L41189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41186-L41189) · [Before (L41797-L41800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41797-L41800)

```diff
-       for (let sF = 0; sF < 3; sF++) {
-         if (0 === cF[sF]) continue;
-         const AF = cF[sF] > 0 ? IF[sF] + 1 : IF[sF];
-         KF = Math.min(KF, (AF - FF[sF]) / cF[sF])
+       for (let as = 0; as < 3; as++) {
+         if (0 === Ms[as]) continue;
+         const Ys = Ms[as] > 0 ? qs[as] + 1 : qs[as];
+         Ps = Math.min(Ps, (Ys - ss[as]) / Ms[as])
```

#### 5773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41806` → after: `L41195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41195) · [Before (L41806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41806)

```diff
-   40773: (FF, cF, IF) => {
+   40823: (ss, Ms, qs) => {
```

#### 5774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41809-L41810` → after: `L41198-L41200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41198-L41200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41198-L41200) · [Before (L41809-L41810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41809-L41810)

```diff
-       f: () => zF,
-       i: () => VF,
+       c: () => Os,
+       d: () => Gs,
+       g: () => os,
```

#### 5775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41813-L41816` → after: `L41203-L41205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41203-L41205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41203-L41205) · [Before (L41813-L41816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41813-L41816)

```diff
-       p: () => iF,
-       q: () => JF,
-       s: () => bF,
-       v: () => kF
+       o: () => Ds,
+       r: () => vs,
+       t: () => ds
```

#### 5776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41818-L41821` → after: `L41207-L41210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41207-L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41207-L41210) · [Before (L41818-L41821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41818-L41821)

```diff
-     var KF = IF(11383),
-       sF = IF(11284);
-     const AF = KF.j.map((FF => {
-         const cF = (0, KF.g)(FF.source, FF.reach).map((FF => sF.g[FF].id)),
+     var Ps = qs(11377),
+       as = qs(11282);
+     const Ys = Ps.l.map((ss => {
+         const Ms = (0, Ps.h)(ss.source, ss.reach).map((ss => as.i[ss].id)),
```

#### 5777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41829-L41830` → after: `L41218-L41219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41218-L41219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41218-L41219) · [Before (L41829-L41830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41829-L41830)

```diff
-           sourceId: sF.g[FF.source].id,
-           fallingId: sF.g[(0, KF.d)(FF.source)].id,
+           sourceId: as.i[ss.source].id,
+           fallingId: as.i[(0, Ps.e)(ss.source)].id,
```

#### 5778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41833` → after: `L41222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41222) · [Before (L41833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41833)

```diff
-           stillId: sF.g[FF.still].id
+           stillId: as.i[ss.still].id
```

#### 5779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41867` → after: `L41256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41256) · [Before (L41867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41867)

```diff
-       return null !== (cF = null === (IF = bF(FF)) || void 0 === IF ? void 0 : IF.kind.family) && void 0 !== cF ? cF : kF(FF)
+       return null !== (Ms = null === (qs = vs(ss)) || void 0 === qs ? void 0 : qs.kind.family) && void 0 !== Ms ? Ms : ds(ss)
```

#### 5780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41872` → after: `L41261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41261) · [Before (L41872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41872)

```diff
-       return null === FF ? null : null !== (cF = rF.get(FF)) && void 0 !== cF ? cF : null
+       return null === ss ? null : null !== (Ms = zs.get(ss)) && void 0 !== Ms ? Ms : null
```

#### 5781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41874` → after: `L41263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41263) · [Before (L41874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41874)

```diff
-     sF.g.Obsidian.id, sF.g["Messy Stone"].id;
+     as.i.Obsidian.id, as.i["Messy Stone"].id;
```

#### 5782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41891-L41893` → after: `L41280-L41282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41280-L41282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41280-L41282) · [Before (L41891-L41893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41891-L41893)

```diff
-         const sF = ("water" === KF.family ? 1 : 2) << 4;
-         for (const IF of [KF.stillId, KF.sourceId]) IF < FF && (cF[IF] = sF);
-         for (const AF of [KF.fallingId, ...KF.flowingIds]) AF < FF && (cF[AF] = sF | YF | ("flowing" !== (IF = uF.get(AF)).state ? 0 : 2 + Math.round(12 * IF.distance / IF.kind.reach)))
+         const as = ("water" === Ps.family ? 1 : 2) << 4;
+         for (const qs of [Ps.stillId, Ps.sourceId]) qs < ss && (Ms[qs] = as);
+         for (const Ys of [Ps.fallingId, ...Ps.flowingIds]) Ys < ss && (Ms[Ys] = as | Bs | ("flowing" !== (qs = bs.get(Ys)).state ? 0 : 2 + Math.round(12 * qs.distance / qs.kind.reach)))
```

#### 5783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41904` → after: `L41293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41293) · [Before (L41904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41904)

```diff
-   40728: (FF, cF, IF) => {
+   40772: (ss, Ms, qs) => {
```

#### 5784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41910-L41915` → after: `L41299-L41302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41299-L41302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41299-L41302) · [Before (L41910-L41915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41910-L41915)

```diff
-       B: () => xF,
-       C: () => LF,
-       G: () => bF,
-       J: () => VF,
-       M: () => JF,
-       c: () => SF,
+       E: () => Gs,
+       F: () => Ds,
+       b: () => ts,
+       d: () => Hs,
```

#### 5785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41917-L41919` → after: `L41304-L41306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41304-L41306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41304-L41306) · [Before (L41917-L41919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41917-L41919)

```diff
-       j: () => DF,
-       k: () => aF,
-       o: () => PF,
+       i: () => ns,
+       l: () => ks,
+       p: () => gs,
```

#### 5786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41921` → after: `L41308-L41310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41308-L41310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41308-L41310) · [Before (L41921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41921)

```diff
-       w: () => uF
+       u: () => Ys,
+       w: () => Ks,
+       x: () => ps
```

#### 5787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41923` → after: `L41312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41312) · [Before (L41923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41923)

```diff
-     const sF = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+     const as = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
```

#### 5788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41927-L41928` → after: `L41316-L41317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41316-L41317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41316-L41317) · [Before (L41927-L41928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41927-L41928)

```diff
-           for (let cF = 0; cF < sF.length; cF++)
-             if (FF === sF[cF]) return !0;
+           for (let Ms = 0; Ms < as.length; Ms++)
+             if (ss === as[Ms]) return !0;
```

#### 5789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41945` → after: `L41334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41334) · [Before (L41945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41945)

```diff
-       return `~${function(FF){return FF.length<2?FF:":"===FF[1]?FF[0]:FF[0]+FF[1]}(cF)}~${FF}`
+       return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Ms)}~${ss}`
```

#### 5790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41976-L41978` → after: `L41365-L41367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41365-L41367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41365-L41367) · [Before (L41976-L41978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41976-L41978)

```diff
-           sF = QF(FF, KF, cF);
-         if (sF > IF) break;
-         IF -= sF, KF += cF
+           as = os(ss, Ps, Ms);
+         if (as > qs) break;
+         qs -= as, Ps += Ms
```

#### 5791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42009` → after: `L41398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41398) · [Before (L42009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42009)

```diff
-       let sF = 2;
+       let as = 2;
```

#### 5792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42012` → after: `L41401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41401) · [Before (L42012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42012)

```diff
-         sF += QF(FF, oF, cF), oF += cF
+         as += os(ss, Fs, Ms), Fs += Ms
```

#### 5793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42014` → after: `L41403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41403) · [Before (L42014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42014)

```diff
-       if (sF <= cF) return `t ${FF}`;
+       if (as <= Ms) return `t ${ss}`;
```

#### 5794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42066` → after: `L41455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41455) · [Before (L42066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42066)

```diff
-   41168: (FF, cF, IF) => {
+   41228: (ss, Ms, qs) => {
```

#### 5795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42068-L42070` → after: `L41457-L41459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41457-L41459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41457-L41459) · [Before (L42068-L42070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42068-L42070)

```diff
-       d: () => bF,
-       h: () => iF,
-       i: () => oF
+       e: () => vs,
+       i: () => gs,
+       j: () => Fs
```

#### 5796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42072-L42074` → after: `L41461-L41463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41461-L41463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41461-L41463) · [Before (L42072-L42074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42072-L42074)

```diff
-     var KF = IF(8275),
-       sF = IF(450),
-       AF = IF(741);
+     var Ps = qs(8162),
+       as = qs(450),
+       Ys = qs(766);
```

#### 5797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42090` → after: `L41479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41479) · [Before (L42090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42090)

```diff
-         const sF = FF.getItemAtIdx(KF);
+         const as = ss.getItemAtIdx(Ps);
```

#### 5798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42092` → after: `L41481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41481) · [Before (L42092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42092)

```diff
-         if (uF(sF)) cF += null !== (IF = sF.amount) && void 0 !== IF ? IF : 1
+         if (bs(as)) Ms += null !== (qs = as.amount) && void 0 !== qs ? qs : 1
```

#### 5799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42099` → after: `L41488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41488) · [Before (L42099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42099)

```diff
-       const uF = FF.dD.csF(cF);
+       const bs = ss.pE.Zas(Ms);
```

#### 5800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42102-L42103` → after: `L41491-L41492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41491-L41492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41491-L41492) · [Before (L42102-L42103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42102-L42103)

```diff
-         const IF = null === (bF = FF.dD.RsF(cF)) || void 0 === bF ? void 0 : bF.inventory;
-         IF && null !== iF(IF) && FF.bloxd.startGliderFuelCooldown(cF, uF, sF.e.getFirecrackerCooldownMultiplier(IF.getItemAtSelectedSlot()))
+         const qs = null === (vs = ss.pE.ras(Ms)) || void 0 === vs ? void 0 : vs.inventory;
+         qs && null !== gs(qs) && ss.bloxd.startGliderFuelCooldown(Ms, bs, as.g.getFirecrackerCooldownMultiplier(qs.getItemAtSelectedSlot()))
```

#### 5801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42107` → after: `L41496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41496) · [Before (L42107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42107)

```diff
-   39826: (FF, cF, IF) => {
+   39781: (ss, Ms, qs) => {
```

#### 5802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42109-L42110` → after: `L41498-L41499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41498-L41499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41498-L41499) · [Before (L42109-L42110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42109-L42110)

```diff
-       var IF, KF, sF, AF, uF, iF, bF, oF;
-       return FF.name === cF.name && ((null === (IF = FF.attributes) || void 0 === IF || null === (KF = IF.customAttributes) || void 0 === KF ? void 0 : KF.stackKey) === (null === (sF = cF.attributes) || void 0 === sF || null === (AF = sF.customAttributes) || void 0 === AF ? void  … [truncated]
+       var qs, Ps, as, Ys, bs, gs, vs, Fs;
+       return ss.name === Ms.name && ((null === (qs = ss.attributes) || void 0 === qs || null === (Ps = qs.customAttributes) || void 0 === Ps ? void 0 : Ps.stackKey) === (null === (as = Ms.attributes) || void 0 === as || null === (Ys = as.customAttributes) || void 0 === Ys ? void  … [truncated]
```

#### 5803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42116` → after: `L41505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41505) · [Before (L42116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42116)

```diff
-   40988: (FF, cF, IF) => {
+   41039: (ss, Ms, qs) => {
```

#### 5804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42119-L42120` → after: `L41508-L41509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41508-L41509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41508-L41509) · [Before (L42119-L42120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42119-L42120)

```diff
-       f: () => bF,
-       i: () => uF,
+       e: () => vs,
+       g: () => bs,
```

#### 5805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42122-L42124` → after: `L41511-L41513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41511-L41513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41511-L41513) · [Before (L42122-L42124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42122-L42124)

```diff
-       o: () => GF,
-       q: () => rF,
-       s: () => sF
+       l: () => Xs,
+       n: () => zs,
+       p: () => as
```

#### 5806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42126` → after: `L41515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41515) · [Before (L42126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42126)

```diff
-     var KF = IF(3354);
+     var Ps = qs(3388);
```

#### 5807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42128-L42129` → after: `L41517-L41518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41517-L41518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41517-L41518) · [Before (L42128-L42129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42128-L42129)

```diff
-     function sF(FF) {
-       const cF = new KF.k(`blockBreakDrop|${FF}`);
+     function as(ss) {
+       const Ms = new Ps.k(`blockBreakDrop|${ss}`);
```

#### 5808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42134` → after: `L41523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41523) · [Before (L42134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42134)

```diff
-       FF.gravityMultiplier = 2, FF.friction = 4, FF.Cu = .02, FF.iQ = 0, FF.fluidDrag = .2
+       ss.gravityMultiplier = 2, ss.friction = 4, ss.Wb = .02, ss.fd = 0, ss.fluidDrag = .2
```

#### 5809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42159` → after: `L41548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41548) · [Before (L42159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42159)

```diff
-   41161: (FF, cF, IF) => {
+   41220: (ss, Ms, qs) => {
```

#### 5810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42161-L42162` → after: `L41550-L41551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41550-L41551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41550-L41551) · [Before (L42161-L42162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42161-L42162)

```diff
-       d: () => KF,
-       e: () => AF
+       b: () => Ps,
+       f: () => Ys
```

#### 5811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42165` → after: `L41554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41554) · [Before (L42165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42165)

```diff
-       sF = [{
+       as = [{
```

#### 5812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42186` → after: `L41575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41575) · [Before (L42186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42186)

```diff
-       return sF.find((cF => cF.exactMatch ? FF === cF.name : FF.includes(cF.name)))
+       return as.find((Ms => Ms.exactMatch ? ss === Ms.name : ss.includes(Ms.name)))
```

#### 5813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42189` → after: `L41578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41578) · [Before (L42189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42189)

```diff
-   39930: (FF, cF, IF) => {
+   39919: (ss, Ms, qs) => {
```

#### 5814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42194` → after: `L41583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41583) · [Before (L42194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42194)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 5815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42203` → after: `L41592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41592) · [Before (L42203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42203)

```diff
-       return KF(FF) || sF(FF) || AF(FF)
+       return Ps(ss) || as(ss) || Ys(ss)
```

#### 5816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42209` → after: `L41597-L41598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41597-L41598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41597-L41598) · [Before (L42209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42209)

```diff
-       f: () => sF
+       g: () => Ys,
+       k: () => as
```

#### 5817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42212` → after: `L41601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41601) · [Before (L42212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42212)

```diff
-   39926: (FF, cF, IF) => {
+   39914: (ss, Ms, qs) => {
```

#### 5818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42214` → after: `L41603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41603) · [Before (L42214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42214)

```diff
-       b: () => oF
+       e: () => Fs
```

#### 5819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42216-L42217` → after: `L41605-L41606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41605-L41606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41605-L41606) · [Before (L42216-L42217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42216-L42217)

```diff
-     var KF = IF(39930),
-       sF = IF(11284);
+     var Ps = qs(39919),
+       as = qs(11282);
```

#### 5820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42222` → after: `L41611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41611) · [Before (L42222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42222)

```diff
-     for (const rF of Object.keys(sF.n))(0, KF.c)(rF) ? AF.push(rF) : (0, KF.f)(rF) && uF.push(rF), (0, KF.e)(rF) && iF.push(rF), (rF.includes(" Bed Head") || rF.includes(" Strongbed Head")) && bF.push(rF);
+     for (const zs of Object.keys(as.q))(0, Ps.e)(zs) ? Ys.push(zs) : (0, Ps.k)(zs) && bs.push(zs), (0, Ps.g)(zs) && gs.push(zs), (zs.includes(" Bed Head") || zs.includes(" Strongbed Head")) && vs.push(zs);
```

#### 5821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42232` → after: `L41621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41621) · [Before (L42232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42232)

```diff
-   41480: (FF, cF, IF) => {
+   41523: (ss, Ms, qs) => {
```

#### 5822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42234-L42235` → after: `L41623-L41624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41623-L41624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41623-L41624) · [Before (L42234-L42235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42234-L42235)

```diff
-       b: () => AF,
-       c: () => rF
+       c: () => Ys,
+       f: () => zs
```

#### 5823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42237-L42238` → after: `L41626-L41627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41626-L41627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41626-L41627) · [Before (L42237-L42238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42237-L42238)

```diff
-     var KF = IF(41471),
-       sF = IF(41487);
+     var Ps = qs(41520),
+       as = qs(41531);
```

#### 5824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42252-L42255` → after: `L41641-L41644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41641-L41644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41641-L41644) · [Before (L42252-L42255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42252-L42255)

```diff
-         zF = Math.min(Math.max(GF * FF, uF), sF.g),
-         BF = Math.min(Math.max(kF * FF, iF), sF.c),
-         JF = Math.max(QF * Math.min(FF, sF.g / GF), bF),
-         SF = Math.max(YF * Math.min(FF, sF.c / kF), oF);
+         Os = Math.min(Math.max(Xs * ss, bs), as.e),
+         is = Math.min(Math.max(ds * ss, gs), as.d),
+         Ds = Math.max(os * Math.min(ss, as.e / Xs), vs),
+         ts = Math.max(Bs * Math.min(ss, as.d / ds), Fs);
```

#### 5825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42261` → after: `L41650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41650) · [Before (L42261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42261)

```diff
-         shadowSize: AF * FF * (null !== (IF = rF.modelScale) && void 0 !== IF ? IF : 1)
+         shadowSize: Ys * ss * (null !== (qs = zs.modelScale) && void 0 !== qs ? qs : 1)
```

#### 5826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42265` → after: `L41654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41654) · [Before (L42265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42265)

```diff
-   40731: (FF, cF, IF) => {
+   40776: (ss, Ms, qs) => {
```

#### 5827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42268` → after: `L41657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41657) · [Before (L42268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42268)

```diff
-       e: () => oF,
+       g: () => Fs,
```

#### 5828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42271-L42273` → after: `L41660-L41662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41660-L41662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41660-L41662) · [Before (L42271-L42273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42271-L42273)

```diff
-     var KF = IF(40734),
-       sF = IF(4532),
-       AF = IF.n(sF);
+     var Ps = qs(40781),
+       as = qs(4550),
+       Ys = qs.n(as);
```

#### 5829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42276` → after: `L41665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41665) · [Before (L42276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42276)

```diff
-       return `${FF}|${cF}|${IF}`
+       return `${ss}|${Ms}|${qs}`
```

#### 5830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42283` → after: `L41672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41672) · [Before (L42283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42283)

```diff
-     const bF = IF(879).g.qG;
+     const vs = qs(902).f.bX;
```

#### 5831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42291` → after: `L41680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41680) · [Before (L42291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42291)

```diff
-   40668: (FF, cF, IF) => {
+   40724: (ss, Ms, qs) => {
```

#### 5832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42293` → after: `L41682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41682) · [Before (L42293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42293)

```diff
-       c: () => uF
+       d: () => bs
```

#### 5833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42295-L42296` → after: `L41684-L41685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41684-L41685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41684-L41685) · [Before (L42295-L42296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42295-L42296)

```diff
-     var KF = IF(11284),
-       sF = IF(450);
+     var Ps = qs(11282),
+       as = qs(450);
```

#### 5834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42371-L42374` → after: `L41760-L41763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41760-L41763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41760-L41763) · [Before (L42371-L42374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42371-L42374)

```diff
-       uF = (0, sF.hb)(KF.n, (FF => {
-         var cF, IF, sF, uF, iF;
-         const bF = (0, KF.f)(FF);
-         return null !== (cF = null !== (IF = null === (sF = AF[bF]) || void 0 === sF ? void 0 : sF.upForceScalar) && void 0 !== IF ? IF : null === (uF = KF.n[FF]) || void 0 === uF || null === (iF = uF.climbableInside) || void 0 === iF ? void 0 : iF.upForceScalar) && void 0 !== cF … [truncated]
+       bs = (0, as.eb)(Ps.q, (ss => {
+         var Ms, qs, as, bs, gs;
+         const vs = (0, Ps.g)(ss);
+         return null !== (Ms = null !== (qs = null === (as = Ys[vs]) || void 0 === as ? void 0 : as.upForceScalar) && void 0 !== qs ? qs : null === (bs = Ps.q[ss]) || void 0 === bs || null === (gs = bs.climbableInside) || void 0 === gs ? void 0 : gs.upForceScalar) && void 0 !== Ms … [truncated]
```

#### 5835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42377` → after: `L41766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41766) · [Before (L42377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42377)

```diff
-   40775: (FF, cF, IF) => {
+   40826: (ss, Ms, qs) => {
```

#### 5836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42382-L42386` → after: `L41771-L41775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41771-L41775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41771-L41775) · [Before (L42382-L42386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42382-L42386)

```diff
-       d: () => sF,
-       g: () => iF,
-       h: () => KF,
-       k: () => AF,
-       m: () => uF
+       e: () => as,
+       i: () => gs,
+       m: () => Ps,
+       p: () => Ys,
+       r: () => bs
```

#### 5837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42388-L42389` → after: `L41777-L41778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41777-L41778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41777-L41778) · [Before (L42388-L42389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42388-L42389)

```diff
-     const sF = {
-       Tm: 0,
+     const as = {
+       bC: 0,
```

#### 5838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42394` → after: `L41783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41783) · [Before (L42394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42394)

```diff
-       if (!cF || !IF || !KF) return sF;
+       if (!Ms || !qs || !Ps) return as;
```

#### 5839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42396` → after: `L41785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41785) · [Before (L42396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42396)

```diff
-       const bF = AF ? FF.Tm + uF : 0;
+       const vs = Ys ? ss.bC + bs : 0;
```

#### 5840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42398` → after: `L41787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41787) · [Before (L42398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42398)

```diff
-         Tm: bF,
+         bC: vs,
```

#### 5841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42407-L42408` → after: `L41796-L41797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41796-L41797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41796-L41797) · [Before (L42407-L42408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42407-L42408)

```diff
-     function iF(FF, cF, IF, KF, sF) {
-       return FF && cF && (0 !== IF[0] && !KF || 0 !== IF[2] && !sF)
+     function gs(ss, Ms, qs, Ps, as) {
+       return ss && Ms && (0 !== qs[0] && !Ps || 0 !== qs[2] && !as)
```

#### 5842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42411` → after: `L41800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41800) · [Before (L42411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42411)

```diff
-   8270: (FF, cF, IF) => {
+   8157: (ss, Ms, qs) => {
```

#### 5843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42415` → after: `L41803-L41804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41803-L41804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41803-L41804) · [Before (L42415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42415)

```diff
-       f: () => kF
+       e: () => as,
+       i: () => ds
```

#### 5844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42417` → after: `L41806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41806) · [Before (L42417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42417)

```diff
-     var KF = IF(8275);
+     var Ps = qs(8162);
```

#### 5845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42419-L42420` → after: `L41808-L41809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41808-L41809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41808-L41809) · [Before (L42419-L42420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42419-L42420)

```diff
-     function sF(FF, cF) {
-       return FF && cF === KF.n.DEFAULT
+     function as(ss, Ms) {
+       return ss && Ms === Ps.q.DEFAULT
```

#### 5846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42430` → after: `L41819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41819) · [Before (L42430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42430)

```diff
-         this.wc = 0, this.Ec = 0, this.yVelocity = 0
+         this.mM = 0, this.sq = 0, this.yVelocity = 0
```

#### 5847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42433` → after: `L41822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41822) · [Before (L42433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42433)

```diff
-         this.wc = 0, this.Ec = 0, this.yVelocity = 0
+         this.mM = 0, this.sq = 0, this.yVelocity = 0
```

#### 5848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42438-L42440` → after: `L41827-L41829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41827-L41829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41827-L41829) · [Before (L42438-L42440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42438-L42440)

```diff
-       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
-       FF.wc = cF ? Math.min(FF.wc + uF / AF * sF, uF) : 0, 0 === IF ? FF.Ec = 0 : KF ? FF.Ec = sF : FF.Ec += sF;
-       const GF = Math.min(FF.Ec, AF) / AF,
+       let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       ss.mM = Ms ? Math.min(ss.mM + bs / Ys * as, bs) : 0, 0 === qs ? ss.sq = 0 : Ps ? ss.sq = as : ss.sq += as;
+       const Xs = Math.min(ss.sq, Ys) / Ys,
```

#### 5849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42442` → after: `L41831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41831) · [Before (L42442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42442)

```diff
-       return FF.yVelocity *= Math.pow(oF, sF), Math.abs(FF.yVelocity) < rF && (FF.yVelocity = 0), kF
+       return ss.yVelocity *= Math.pow(Fs, as), Math.abs(ss.yVelocity) < zs && (ss.yVelocity = 0), ds
```

#### 5850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42445` → after: `L41834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41834) · [Before (L42445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42445)

```diff
-   41487: (FF, cF, IF) => {
+   41531: (ss, Ms, qs) => {
```

#### 5851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42447-L42448` → after: `L41836-L41837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41836-L41837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41836-L41837) · [Before (L42447-L42448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42447-L42448)

```diff
-       c: () => sF,
-       g: () => KF
+       d: () => as,
+       e: () => Ps
```

#### 5852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42451-L42452` → after: `L41840-L41841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41840-L41841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41840-L41841) · [Before (L42451-L42452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42451-L42452)

```diff
-       sF = 90;
-     Math.min(KF, sF)
+       as = 90;
+     Math.min(Ps, as)
```

#### 5853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42454` → after: `L41843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41843) · [Before (L42454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42454)

```diff
-   40631: (FF, cF, IF) => {
+   40674: (ss, Ms, qs) => {
```

#### 5854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42457-L42458` → after: `L41846-L41847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41846-L41847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41846-L41847) · [Before (L42457-L42458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42457-L42458)

```diff
-       g: () => uF,
-       h: () => iF
+       e: () => bs,
+       g: () => gs
```

#### 5855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42461` → after: `L41850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41850) · [Before (L42461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42461)

```diff
-       sF = IF.n(KF),
+       as = qs.n(Ps),
```

#### 5856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42465` → after: `L41854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41854) · [Before (L42465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42465)

```diff
-     const SF = [1, 20, 0, 8, 229, 9, 7, "e", "f", 4, 255, "length", "c", 3, "a", 56, "undefined", 2, 63, 6, "fromCodePoint", 12, "push", "b", 125, 91, 8191, 88, 13, 14, 228, 147, 148, 60, 17, !1, 81, 223, 40, 75, 113, 54, 107, 38, "h", "i", 213, 224, 190, "g", 5, "d", !0, 93, 83, … [truncated]
+     const ts = ["b", 0, 1, 8, "c", 193, "i", "g", "e", "f", 4, 255, "length", 23, 217, 246, "undefined", void 0, 205, 240, 131, "a", 63, 6, "fromCodePoint", 7, 12, "push", 181, 97, 2, "h", 54, 91, 94, 8191, 88, 13, 14, "d", 29, 84, 124, 66, 179, 243, 49, 81, 44, 111, 9, 25, 174,  … [truncated]
```

#### 5857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42468-L42471` → after: `L41857-L41860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41857-L41860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41857-L41860) · [Before (L42468-L42471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42468-L42471)

```diff
-       return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = function(...FF) {
-         for (DF(FF[SF[11]] = SF[0], FF[SF[0]] = 'EdciYAjHhLNtUWRgSlmGfFMI0u#Z[~vxQ5@TbBKn2{C$9yq;*r|?Ve:]J}/_.sa,DOPXk4+p&6"38^=!`)7%1<>woz(', FF[SF[1]] = "" + (FF[SF[2]] || ""), FF[SF[4]] = FF[SF[1]].length, FF[SF[9]] = [], FF[SF[7]] = SF[2], FF[SF[8]] = SF[2], FF[SF[6]] = -SF[0 … [truncated]
-           if (FF[SF[5]] = FF[SF[0]].indexOf(FF[SF[1]][FF[SF[3]]]), FF[SF[5]] !== -SF[0])
-             if (FF[SF[6]] < SF[2]) FF[SF[6]] = FF[SF[5]];
+       return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
+         for (Ss(ss[ts[12]] = ts[2], ss[-ts[5]] = 'KZPWMs^,G+aLr~(fB>ju97$*gb5kwz2./AC]x<y}4@cDTniHEltVqOQYNeJpFRhomU!;S?dI`%v:8_"#6={[013&)|X', ss[ts[0]] = "" + (ss[ts[1]] || ""), ss[ts[4]] = ss[ts[0]].length, ss[ts[10]] = [], ss[ts[8]] = ts[1], ss[ts[9]] = ts[1], ss[ts[7]] = -ts … [truncated]
+           if (ss[ts[6]] = ss[-ts[5]].indexOf(ss[ts[0]][ss[ts[3]]]), ss[ts[6]] !== -ts[2])
+             if (ss[ts[7]] < ts[1]) ss[ts[7]] = ss[ts[6]];
```

#### 5858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42473` → after: `L41862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41862) · [Before (L42473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42473)

```diff
-               DF(FF[SF[6]] += FF[SF[5]] * SF[25], FF[SF[7]] |= FF[SF[6]] << FF[SF[8]], FF[SF[8]] += (FF[SF[6]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
+               Ss(ss[ts[7]] += ss[ts[6]] * ts[33], ss[ts[8]] |= ss[ts[7]] << ss[ts[9]], ss[ts[9]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
```

#### 5859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42475-L42479` → after: `L41864-L41868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41864-L41868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41864-L41868) · [Before (L42475-L42479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42475-L42479)

```diff
-                 DF(FF[SF[9]].push(FF[SF[7]] & SF[10]), FF[SF[7]] >>= SF[3], FF[SF[8]] -= SF[3])
-               } while (FF[SF[8]] > SF[6]);
-               FF[SF[6]] = -SF[0]
-             } return FF[SF[6]] > -SF[0] && FF[SF[9]].push((FF[SF[7]] | FF[SF[6]] << FF[SF[8]]) & SF[10]), tF(FF[SF[9]])
-       }(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
+                 Ss(ss[ts[10]].push(ss[ts[8]] & ts[11]), ss[ts[8]] >>= ts[3], ss[ts[9]] -= ts[3])
+               } while (ss[ts[9]] > ts[25]);
+               ss[ts[7]] = -ts[2]
+             } return ss[ts[7]] > -ts[2] && ss[ts[10]].push((ss[ts[8]] | ss[ts[7]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
+       }(zs[ss[ts[1]]]) : Fs[ss[ts[1]]]
```

#### 5860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42483` → after: `L41872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41872) · [Before (L42483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42483)

```diff
-       return FF[SF[11]] = SF[0], typeof kF !== SF[16] && kF ? (new kF).decode(new QF(FF[SF[2]])) : typeof YF !== SF[16] && YF ? YF.from(FF[SF[2]]).toString("utf-8") : JF(FF[SF[2]])
+       return ss[ts[12]] = ts[2], typeof ds !== ts[16] && ds ? (new ds).decode(new os(ss[ts[1]])) : typeof Bs !== ts[16] && Bs ? Bs.from(ss[ts[1]]).toString("utf-8") : Ds(ss[ts[1]])
```

#### 5861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42487-L42488` → after: `L41876-L41877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41876-L41877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41876-L41877) · [Before (L42487-L42488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42487-L42488)

```diff
-     DF(oF = {}, rF = ['2}~8{3U+[RP`E.Q0qkkA3)0Vym>~:Wg#efXe],teD,hs@BHKN"L?Z=Heb}]', 'L}%"t"`j:/A?Ic@BpOTQdnI;7:v0g|[C', "d.6??nFGDmG!e*~T0.*r:e4IhN4e#AmnIO=pw=zl,eT", "UgKY><oq>/q8_/B08f>xg}`q_Oylg7_~", ".L4NO1?HmL;0wRZ~zE", "@*|Z!|:c[O6JNBoTq2d3{:FWdU@4Siw@3?c", '[@V"|/FW$O:+"u … [truncated]
-       DF(FF[SF[11]] = SF[2], FF[SF[14]] = [function() {
+     Ss(Fs = {}, zs = ["ao.2B[mgWF6FJ~F*~5xzgeSiPeoL9IG", '=U|Gw"%Z|(/p=g<<)(#8cR5G?Q].y~KgNV$+M`~o}~~2*t$C', "4Q)^iS}e9+CU:5_uUEqa", "gI.wX852mjc7C<1@,v#qA1*@^", "WD0z6xcJZ!q?((uw#K", "<Q&qpibORjG:wk<<F.YM<pjP,", 'F+P`}Sk,NUsVgIi5rjB+oYG2v(J_P5GbWF5:C"JPum3d:W(ksQ/+XQe*cU5', "VeA … [truncated]
+       Ss(ss[ts[12]] = ts[1], ss[ts[0]] = [function() {
```

#### 5862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42496` → after: `L41885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41885) · [Before (L42496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42496)

```diff
-       }], FF[SF[0]] = void 0, FF[SF[12]] = []);
+       }], ss[ts[2]] = ts[17], ss[ts[13]] = []);
```

#### 5863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42498` → after: `L41887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41887) · [Before (L42498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42498)

```diff
-         DF(FF[SF[0]] = Object, FF[SF[12]][SF[22]]("".__proto__.constructor.name))
+         Ss(ss[ts[2]] = Object, ss[ts[13]][ts[27]]("".__proto__.constructor.name))
```

#### 5864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42500-L42503` → after: `L41889-L41892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41889-L41892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41889-L41892) · [Before (L42500-L42503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42500-L42503)

```diff
-       FF: for (FF[SF[13]] = SF[2]; FF[SF[13]] < FF[SF[14]][SF[11]]; FF[SF[13]]++) try {
-         for (FF[SF[0]] = FF[SF[14]][FF[SF[13]]](), FF[SF[15]] = SF[2]; FF[SF[15]] < FF[SF[12]][SF[11]]; FF[SF[15]]++)
-           if (typeof FF[SF[0]][FF[SF[12]][FF[SF[15]]]] === SF[16]) continue FF;
-         return FF[SF[0]]
+       ss: for (ss[-ts[14]] = ts[1]; ss[-ts[14]] < ss[ts[0]][ts[12]]; ss[-ts[14]]++) try {
+         for (ss[ts[2]] = ss[ts[0]][ss[-ts[14]]](), ss[-ts[15]] = ts[1]; ss[-ts[15]] < ss[ts[13]][ts[12]]; ss[-ts[15]]++)
+           if (typeof ss[ts[2]][ss[ts[13]][ss[-ts[15]]]] === ts[16]) continue ss;
+         return ss[ts[2]]
```

#### 5865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42505-L42519` → after: `L41894-L41899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41894-L41899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41894-L41899) · [Before (L42505-L42519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42505-L42519)

```diff
-       return FF[SF[0]] || this
-     }() || {}, kF = GF.TextDecoder, QF = GF.Uint8Array, YF = GF.zG, zF = GF.String || String, BF = GF.Array || Array, JF = function(...FF) {
-       return DF(FF[SF[11]] = SF[2], FF[SF[23]] = new BF(SF[82]), FF[SF[12]] = zF[SF[20]] || zF.fromCharCode, FF[SF[17]] = []),
-         function(cF) {
-           var IF, KF, sF, AF;
-           for (DF(KF = void 0, sF = cF[SF[11]], FF[SF[17]][SF[11]] = SF[2]), AF = SF[2]; AF < sF;) DF(KF = cF[AF++], KF <= SF[81] ? IF = KF : KF <= SF[37] ? IF = (31 & KF) << SF[19] | cF[AF++] & SF[18] : KF <= 239 ? IF = (15 & KF) << SF[21] | (cF[AF++] & SF[18]) << SF[19] | cF[AF … [truncated]
-           return FF[SF[17]].join("")
-         }
-     }()), VF(76) in RF && function(...FF) {
-       DF(FF[SF[11]] = SF[2], FF[SF[24]] = function(FF) {
-         var cF, IF, KF, sF, AF, uF, iF = SF[2];
-         for (DF(cF = {}, IF = SF[2], KF = SF[2], sF = SF[2], AF = FF.length), uF = SF[2]; uF < AF; uF++) {
-           var bF;
-           for (DF(cF = {}, IF = SF[2], KF = SF[0]), bF = uF + SF[0]; bF < AF; bF++) FF[uF].x !== FF[bF].x || FF[uF].y !== FF[bF].y ? (cF[sF = FF[uF].y === FF[bF].y ? Number.MAX_SAFE_INTEGER : (FF[uF].x - FF[bF].x) / (FF[uF].y - FF[bF].y)] || (cF[sF] = SF[2]), DF(cF[sF]++, IF = Ma … [truncated]
-           DF(IF += KF, iF = Math.max(iF, IF))
+       return ss[ts[2]] || this
+     }() || {}, ds = Xs.TextDecoder, os = Xs.Uint8Array, Bs = Xs.hz, Os = Xs.String || String, is = Xs.Array || Array, Ds = function(...ss) {
+       return Ss(ss[ts[12]] = ts[1], ss[-ts[28]] = new is(ts[69]), ss[ts[2]] = Os[ts[24]] || Os.fromCharCode, ss[ts[18]] = []),
+         function(...Ms) {
+           for (Ss(Ms[ts[12]] = ts[2], Ms[ts[21]] = ts[17], Ms[-ts[20]] = ts[17], Ms[ts[19]] = Ms[ts[1]][ts[12]], ss[ts[18]][ts[12]] = ts[1]), Ms[ts[10]] = ts[1]; Ms[ts[10]] < Ms[ts[19]];) Ss(Ms[-ts[20]] = Ms[ts[1]][Ms[ts[10]]++], Ms[-ts[20]] <= ts[68] ? Ms[ts[21]] = Ms[-ts[20]] : … [truncated]
+           return ss[ts[18]].join("")
```

#### 5866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42521-L42527` → after: `L41901-L41905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41901-L41905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41901-L41905) · [Before (L42521-L42527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42521-L42527)

```diff
-         return iF
-       }, console.log(FF[SF[24]]))
-     }();
-     const pF = sF()[VF(SF[36])](),
-       fF = sF()[VF(SF[36])](),
-       MF = sF()[VF(SF[36])](),
-       eF = SF[21];
+     }());
+     const Qs = as()[Gs(ts[29])](),
+       Ws = as()[Gs(ts[29])](),
+       Es = as()[Gs(ts[29])](),
+       cs = ts[26];
```

#### 5867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42532-L42537` → after: `L41910-L41915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41910-L41915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41910-L41915) · [Before (L42532-L42537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42532-L42537)

```diff
-     DF(uF = (...FF) => {
-       function cF(...FF) {
-         return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = function(...FF) {
-           for (DF(FF[SF[11]] = SF[0], FF[SF[14]] = 'xu+.<)&zU^O,{M@#hB*~_/oGcI?:myr!AnDk|W17Zs"bNiq42lH`K6ga9$fvpJ}3T>XQ85C]FPRdj0wt[YS;=E(%eLV', FF[SF[17]] = "" + (FF[SF[2]] || ""), FF[SF[12]] = FF[SF[17]].length, FF[SF[37]] = [], FF[SF[7]] = SF[2], FF[SF[8]] = SF[2], FF[SF[38]] … [truncated]
-             if (FF[SF[5]] = FF[SF[14]].indexOf(FF[SF[17]][FF[SF[3]]]), FF[SF[5]] !== -SF[0])
-               if (FF[SF[38]] < SF[2]) FF[SF[38]] = FF[SF[5]];
+     Ss(bs = (ss, Ms, qs, Ps, as, bs, gs, vs, Xs) => {
+       function ds(ss) {
+         return typeof Fs[ss] === ts[16] ? Fs[ss] = function(...ss) {
+           for (Ss(ss[ts[12]] = ts[2], ss[ts[2]] = 'U*0`_Z@qno}t=?9lNh/|CF%p{eJuM]yigRXz84LYvmBdS+b>DAP,#a~Iw7E3jV1!x$GQ5^K.f&s<2)HTk(rW:O"[c6;', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[4]] = ss[ts[30]].length, ss[ts[39]] = [], ss[-ts[34]] = ts[1], ss[ts[9]] = ts[1], ss[ts[7]]  … [truncated]
+             if (ss[-ts[32]] = ss[ts[2]].indexOf(ss[ts[30]][ss[ts[31]]]), ss[-ts[32]] !== -ts[2])
+               if (ss[ts[7]] < ts[1]) ss[ts[7]] = ss[-ts[32]];
```

#### 5868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42539` → after: `L41917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41917) · [Before (L42539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42539)

```diff
-                 DF(FF[SF[38]] += FF[SF[5]] * SF[25], FF[SF[7]] |= FF[SF[38]] << FF[SF[8]], FF[SF[8]] += (FF[SF[38]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
+                 Ss(ss[ts[7]] += ss[-ts[32]] * ts[33], ss[-ts[34]] |= ss[ts[7]] << ss[ts[9]], ss[ts[9]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
```

#### 5869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42541-L42545` → after: `L41919-L41923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41919-L41923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41919-L41923) · [Before (L42541-L42545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42541-L42545)

```diff
-                   DF(FF[SF[37]].push(FF[SF[7]] & SF[10]), FF[SF[7]] >>= SF[3], FF[SF[8]] -= SF[3])
-                 } while (FF[SF[8]] > SF[6]);
-                 FF[SF[38]] = -SF[0]
-               } return FF[SF[38]] > -SF[0] && FF[SF[37]].push((FF[SF[7]] | FF[SF[38]] << FF[SF[8]]) & SF[10]), tF(FF[SF[37]])
-         }(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
+                   Ss(ss[ts[39]].push(ss[-ts[34]] & ts[11]), ss[-ts[34]] >>= ts[3], ss[ts[9]] -= ts[3])
+                 } while (ss[ts[9]] > ts[25]);
+                 ss[ts[7]] = -ts[2]
+               } return ss[ts[7]] > -ts[2] && ss[ts[39]].push((ss[-ts[34]] | ss[ts[7]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[39]])
+         }(zs[ss]) : Fs[ss]
```

#### 5870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42547-L42553` → after: `L41925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41925) · [Before (L42547-L42553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42547-L42553)

```diff
-       if (FF[SF[11]] = SF[5], cF(82) in RF && function(...FF) {
-           DF(FF[SF[11]] = SF[2], FF[SF[23]] = function(...FF) {
-             for (DF(FF[SF[11]] = SF[0], FF[-SF[40]] = FF[SF[2]].length, FF[-SF[41]] = [], FF[-SF[42]] = SF[2]), FF[SF[39]] = SF[2]; FF[SF[39]] < FF[-SF[40]]; FF[SF[39]]++) FF[-SF[41]].push(FF[SF[39]] !== SF[2] && FF[SF[2]][FF[SF[39]]] > FF[SF[2]][FF[SF[39]] - SF[0]] ? FF[-SF[41]] … [truncated]
-             for (FF[SF[7]] = FF[-SF[40]] - SF[0]; FF[SF[7]] >= SF[2]; FF[SF[7]]--) FF[SF[7]] !== FF[-SF[40]] - SF[0] && FF[SF[2]][FF[SF[7]]] > FF[SF[2]][FF[SF[7]] + SF[0]] && (FF[-SF[41]][FF[SF[7]]] = Math.max(FF[-SF[41]][FF[SF[7]]], FF[-SF[41]][FF[SF[7]] + SF[0]] + SF[0])), FF[- … [truncated]
-             return FF[-SF[42]]
-           }, console.log(FF[SF[23]]))
-         }(), !FF[SF[0]][cF(SF[54]) + cF(84) + cF(SF[60]) + cF(86)]) {
+       if (!Ms[ds(ts[58]) + ds(ts[59]) + ds(ts[60]) + ds(ts[61])]) {
```

#### 5871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42555-L42557` → after: `L41927-L41929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41927-L41929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41927-L41929) · [Before (L42555-L42557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42555-L42557)

```diff
-           for (DF(FF[SF[11]] = SF[0], FF[SF[0]] = '>bXtAHEUc4mx.7vy#Tq})l_riFeg*sG25~Y%Vd"6hB;!S]0W:w+@C8oN`^(3Q&Zz=JR,fM1kL/OaP{KD<$[pu9I?j|n', FF[-SF[43]] = "" + (FF[SF[2]] || ""), FF[SF[13]] = FF[-SF[43]].length, FF[SF[9]] = [], FF[-SF[47]] = SF[2], FF[SF[19]] = SF[2], FF[SF[4 … [truncated]
-             if (FF[SF[45]] = FF[SF[0]].indexOf(FF[-SF[43]][FF[SF[44]]]), FF[SF[45]] !== -SF[0])
-               if (FF[SF[46]] < SF[2]) FF[SF[46]] = FF[SF[45]];
+           for (Ss(ss[ts[12]] = ts[2], ss[-ts[41]] = '$:(3]vx&[{Va<IXi7r2YUbc4|u`"A?>MLyW)1.l=K%6pR;8jgd+Dk/G_B~Qo#Hf}ztE0FP@Ne!wJ9ST,*CmsOhZq^5n', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[40]] = ss[ts[30]].length, ss[ts[10]] = [], ss[ts[43]] = ts[1], ss[ts[9]] = ts[1], ss[-ts[4 … [truncated]
+             if (ss[ts[6]] = ss[-ts[41]].indexOf(ss[ts[30]][ss[-ts[37]]]), ss[ts[6]] !== -ts[2])
+               if (ss[-ts[42]] < ts[1]) ss[-ts[42]] = ss[ts[6]];
```

#### 5872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42559` → after: `L41931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41931) · [Before (L42559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42559)

```diff
-                 DF(FF[SF[46]] += FF[SF[45]] * SF[25], FF[-SF[47]] |= FF[SF[46]] << FF[SF[19]], FF[SF[19]] += (FF[SF[46]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
+                 Ss(ss[-ts[42]] += ss[ts[6]] * ts[33], ss[ts[43]] |= ss[-ts[42]] << ss[ts[9]], ss[ts[9]] += (ss[-ts[42]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
```

#### 5873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42561-L42564` → after: `L41933-L41936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41933-L41936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41933-L41936) · [Before (L42561-L42564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42561-L42564)

```diff
-                   DF(FF[SF[9]].push(FF[-SF[47]] & SF[10]), FF[-SF[47]] >>= SF[3], FF[SF[19]] -= SF[3])
-                 } while (FF[SF[19]] > SF[6]);
-                 FF[SF[46]] = -SF[0]
-               } return FF[SF[46]] > -SF[0] && FF[SF[9]].push((FF[-SF[47]] | FF[SF[46]] << FF[SF[19]]) & SF[10]), tF(FF[SF[9]])
+                   Ss(ss[ts[10]].push(ss[ts[43]] & ts[11]), ss[ts[43]] >>= ts[3], ss[ts[9]] -= ts[3])
+                 } while (ss[ts[9]] > ts[25]);
+                 ss[-ts[42]] = -ts[2]
+               } return ss[-ts[42]] > -ts[2] && ss[ts[10]].push((ss[ts[43]] | ss[-ts[42]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
```

#### 5874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42568-L42583` → after: `L41940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41940) · [Before (L42568-L42583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42568-L42583)

```diff
-           return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = YF(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
-         }
-         zF(87), FF[SF[0]][zF(90) + zF(SF[25]) + zF(92)] = FF[SF[6]]
-       }
-       if (DF(FF[SF[0]][cF(SF[53]) + cF(94) + cF(95)] = SF[52], FF[SF[0]][cF(SF[53]) + cF(96) + cF(97)] = FF[SF[0]][cF(SF[66]) + cF(SF[67]) + cF(SF[68])], FF[-SF[64]] = FF[SF[9]]), FF[SF[9]] === SF[2] && FF[SF[50]] !== SF[2]) {
-         function BF(...FF) {
-           for (DF(FF[SF[11]] = SF[0], FF[SF[54]] = 'u#7no5OV`W?xUiFt&|m8vR>HT{eM}bAlE[%.wy^(,~r9]p42Xs"0$GLPI=jYc;)!:zdCq1QJf+Z36K_*aD@SgN<Bkh/', FF[SF[17]] = "" + (FF[SF[2]] || ""), FF[-SF[55]] = FF[SF[17]].length, FF[SF[57]] = [], FF[SF[56]] = SF[2], FF[SF[19]] = SF[2], FF[SF[6 … [truncated]
-             if (FF[SF[45]] = FF[SF[54]].indexOf(FF[SF[17]][FF[SF[44]]]), FF[SF[45]] !== -SF[0])
-               if (FF[SF[6]] < SF[2]) FF[SF[6]] = FF[SF[45]];
-               else {
-                 DF(FF[SF[6]] += FF[SF[45]] * SF[25], FF[SF[56]] |= FF[SF[6]] << FF[SF[19]], FF[SF[19]] += (FF[SF[6]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
-                 do {
-                   DF(FF[SF[57]].push(FF[SF[56]] & SF[10]), FF[SF[56]] >>= SF[3], FF[SF[19]] -= SF[3])
-                 } while (FF[SF[19]] > SF[6]);
-                 FF[SF[6]] = -SF[0]
-               } return FF[SF[6]] > -SF[0] && FF[SF[57]].push((FF[SF[56]] | FF[SF[6]] << FF[SF[19]]) & SF[10]), tF(FF[SF[57]])
+           return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = Es(zs[ss[ts[1]]]) : Fs[ss[ts[1]]]
```

#### 5875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42587` → after: `L41944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41944) · [Before (L42587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42587)

```diff
-           return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = BF(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
+           ss[ts[12]] = ts[1]
```

#### 5876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42589-L42657` → after: `L41946-L41959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41946-L41959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41946-L41959) · [Before (L42589-L42657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42589-L42657)

```diff
-         JF(101) + "U" in RF && (module.exports = async (FF = (...FF) => {
-           throw FF[SF[11]] = SF[2], new Error(function(...FF) {
-             if (FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16]) return oF[FF[SF[2]]] = function(...FF) {
-               for (DF(FF[SF[11]] = SF[0], FF[SF[0]] = 'qnP/A(tQs1ey`k^+.*)=&<B4:Y#rf|NJug_HM35RWzivTXCKd9!pDSVjh%[Fo$cZOEl0~;>@}LaGU62b?]m{7,xw"8I', FF[-SF[37]] = "" + (FF[SF[2]] || ""), FF[SF[13]] = FF[-SF[37]].length, FF[-SF[57]] = [], FF[SF[59]] = SF[2], FF[SF[8]] = SF[2], FF[ … [truncated]
-                 if (FF[SF[45]] = FF[SF[0]].indexOf(FF[-SF[37]][FF[SF[44]]]), FF[SF[45]] !== -SF[0])
-                   if (FF[-SF[58]] < SF[2]) FF[-SF[58]] = FF[SF[45]];
-                   else {
-                     DF(FF[-SF[58]] += FF[SF[45]] * SF[25], FF[SF[59]] |= FF[-SF[58]] << FF[SF[8]], FF[SF[8]] += (FF[-SF[58]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
-                     do {
-                       DF(FF[-SF[57]].push(FF[SF[59]] & SF[10]), FF[SF[59]] >>= SF[3], FF[SF[8]] -= SF[3])
-                     } while (FF[SF[8]] > SF[6]);
-                     FF[-SF[58]] = -SF[0]
-                   } FF[-SF[58]] > -SF[0] && FF[-SF[57]].push((FF[SF[59]] | FF[-SF[58]] << FF[SF[8]]) & SF[10]);
-               return tF(FF[-SF[57]])
-             }(rF[FF[SF[2]]]);
-             return oF[FF[SF[2]]]
- ... (53 more removed lines; see GitHub link above)
+         ps(102) + "9" in Us && Hs(), Ms[ps(112) + ps(113) + ps(ts[71])] = vs
+       }
+       Ss(Ms[ds(ts[58]) + ds(ts[59]) + ds(ts[60]) + ds(ts[61])] = !0, Ms[ds(ts[58]) + ds(115) + ds(116) + ds(117)] = Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])]);
+       let os = as;
+       as === ts[1] && bs !== ts[1] && (os = ts[2]);
+       const Bs = vs + (os < ts[1] ? -bs : bs) * (as !== ts[1] ? Math[ts[62]] / ts[10] : Math[ts[62]] / ts[30]),
+         Os = Ys[ts[8]][ds(121)](Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])], Bs),
+         is = Xs / ts[75],
+         Ds = Os * (ts[2] - Math[ds(122)](-cs * is)),
+         Gs = Ps[ds(123) + "te"] * is,
+         Qs = Ys[ts[8]][ds(ts[42])](Ds, -Gs, Gs);
+       Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] = (Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] + Qs) % (Math[ts[62]] * ts[30]);
+       const Ws = Ys[ts[8]][ds(ts[42])](Math[ds(ts[67])](Os) / (Math[ts[62]] / ts[30]), ts[1], ts[2]);
+       os !== ts[1] ? Ss(qs.heading = os > ts[1] ? Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] : Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] + Math[ts[62]], qs[ts[66]] = gs * Math[ds(ts[67])](os) * (ts[2] - Ps[ds(126) + ds(ts[68]) + ds(ts[69]) + ds(ts[65])] * Ws)) : qs[ts[66]] = ts[1]
```

#### 5877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42660-L42663` → after: `L41962-L41965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41962-L41965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41962-L41965) · [Before (L42660-L42663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42660-L42663)

```diff
-         return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = function(...FF) {
-           for (DF(FF[SF[11]] = SF[0], FF[SF[72]] = 'A&4;dPFwTLhQlYK$f[12ca`"Hxp,Gki9ZsV<Bq)vuW?S*j67>N8z|bI~{OyCUDXen3mo:]^R%g=(r!J.+0/EM5_@#}t', FF[SF[23]] = "" + (FF[SF[2]] || ""), FF[SF[12]] = FF[SF[23]].length, FF[-SF[70]] = [], FF[SF[50]] = SF[2], FF[-SF[73]] = SF[2], FF[SF[ … [truncated]
-             if (FF[SF[45]] = FF[SF[72]].indexOf(FF[SF[23]][FF[SF[44]]]), FF[SF[45]] !== -SF[0])
-               if (FF[SF[49]] < SF[2]) FF[SF[49]] = FF[SF[45]];
+         return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
+           for (Ss(ss[ts[12]] = ts[2], ss[-ts[70]] = 'PAF&f^C{gLxK/k)DrvMX4@m5hdG}ZT9sz*yWJp$`?cUVnYlH+j|I;%qb.iSE]Q,N7a<6=t3BoRuw#O(1~0[2!>8_"e:', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[55]] = ss[ts[30]].length, ss[ts[10]] = [], ss[ts[8]] = ts[1], ss[ts[23]] = ts[1], ss[ts[7] … [truncated]
+             if (ss[-ts[68]] = ss[-ts[70]].indexOf(ss[ts[30]][ss[ts[31]]]), ss[-ts[68]] !== -ts[2])
+               if (ss[ts[7]] < ts[1]) ss[ts[7]] = ss[-ts[68]];
```

#### 5878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42665` → after: `L41967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41967) · [Before (L42665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42665)

```diff
-                 DF(FF[SF[49]] += FF[SF[45]] * SF[25], FF[SF[50]] |= FF[SF[49]] << FF[-SF[73]], FF[-SF[73]] += (FF[SF[49]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
+                 Ss(ss[ts[7]] += ss[-ts[68]] * ts[33], ss[ts[8]] |= ss[ts[7]] << ss[ts[23]], ss[ts[23]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
```

#### 5879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42667-L42671` → after: `L41969-L41973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41969-L41973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41969-L41973) · [Before (L42667-L42671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42667-L42671)

```diff
-                   DF(FF[-SF[70]].push(FF[SF[50]] & SF[10]), FF[SF[50]] >>= SF[3], FF[-SF[73]] -= SF[3])
-                 } while (FF[-SF[73]] > SF[6]);
-                 FF[SF[49]] = -SF[0]
-               } return FF[SF[49]] > -SF[0] && FF[-SF[70]].push((FF[SF[50]] | FF[SF[49]] << FF[-SF[73]]) & SF[10]), tF(FF[-SF[70]])
-         }(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
+                   Ss(ss[ts[10]].push(ss[ts[8]] & ts[11]), ss[ts[8]] >>= ts[3], ss[ts[23]] -= ts[3])
+                 } while (ss[ts[23]] > ts[25]);
+                 ss[ts[7]] = -ts[2]
+               } return ss[ts[7]] > -ts[2] && ss[ts[10]].push((ss[ts[8]] | ss[ts[7]] << ss[ts[23]]) & ts[11]), Zs(ss[ts[10]])
+         }(zs[ss[ts[1]]]) : Fs[ss[ts[1]]]
```

#### 5880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42673-L42676` → after: `L41975-L41978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41975-L41978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41975-L41978) · [Before (L42673-L42676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42673-L42676)

```diff
-       FF[SF[11]] = SF[17];
-       const IF = FF[SF[0]][VF(115) + cF(116) + cF(117) + cF(118)],
-         KF = FF[SF[2]].YKF;
-       return AF[SF[51]][cF(119)](IF + AF[SF[51]][cF(120)](IF, FF[SF[0]][cF(121) + cF(122) + cF(123)]) * KF, Math[SF[65]] * SF[17])
+       ss[ts[12]] = ts[30];
+       const qs = ss[ts[2]][Ms(129) + Ms(130) + Ms(ts[20]) + Ms(132)],
+         Ps = ss[ts[1]].nPs;
+       return Ys[ts[8]][Ms(133)](qs + Ys[ts[8]][Ms(134)](qs, ss[ts[2]][Ms(135) + Ms(136) + Ms(137)]) * Ps, Math[ts[62]] * ts[30])
```

#### 5881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42679-L42682` → after: `L41981-L41984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41981-L41984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41981-L41984) · [Before (L42679-L42682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42679-L42682)

```diff
-         return FF[SF[11]] = SF[0], typeof oF[FF[SF[2]]] === SF[16] ? oF[FF[SF[2]]] = function(...FF) {
-           for (DF(FF[SF[11]] = SF[0], FF[SF[14]] = '04}+x39@[Z|(H{2Ej%STga,sm5>u:^_Q7;dWrK$8#*!JF&hlnb`ifAoGN~v]D/Bk<ptUeqO?RcM.)16VP=wzIYCLy"X', FF[-SF[74]] = "" + (FF[SF[2]] || ""), FF[SF[13]] = FF[-SF[74]].length, FF[SF[9]] = [], FF[SF[75]] = SF[2], FF[SF[17]] = SF[2], FF[SF[6 … [truncated]
-             if (FF[SF[5]] = FF[SF[14]].indexOf(FF[-SF[74]][FF[SF[44]]]), FF[SF[5]] !== -SF[0])
-               if (FF[SF[6]] < SF[2]) FF[SF[6]] = FF[SF[5]];
+         return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
+           for (Ss(ss[ts[12]] = ts[2], ss[-ts[71]] = 'z@0u`6A>x~d,DnB&$JQEy+532g%iHO:X^UT/R<}];M4)!_KL?1WsC(tPlZYbc#|=V"hFqv.Iaf{w*9emkGN7[8Sojrp', ss[ts[0]] = "" + (ss[ts[1]] || ""), ss[ts[55]] = ss[ts[0]].length, ss[ts[10]] = [], ss[-ts[72]] = ts[1], ss[ts[9]] = ts[1], ss[ts[25] … [truncated]
+             if (ss[ts[6]] = ss[-ts[71]].indexOf(ss[ts[0]][ss[ts[31]]]), ss[ts[6]] !== -ts[2])
+               if (ss[ts[25]] < ts[1]) ss[ts[25]] = ss[ts[6]];
```

#### 5882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42684` → after: `L41986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41986) · [Before (L42684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42684)

```diff
-                 DF(FF[SF[6]] += FF[SF[5]] * SF[25], FF[SF[75]] |= FF[SF[6]] << FF[SF[17]], FF[SF[17]] += (FF[SF[6]] & SF[26]) > SF[27] ? SF[28] : SF[29]);
+                 Ss(ss[ts[25]] += ss[ts[6]] * ts[33], ss[-ts[72]] |= ss[ts[25]] << ss[ts[9]], ss[ts[9]] += (ss[ts[25]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
```

#### 5883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42686-L42690` → after: `L41988-L41992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41988-L41992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41988-L41992) · [Before (L42686-L42690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42686-L42690)

```diff
-                   DF(FF[SF[9]].push(FF[SF[75]] & SF[10]), FF[SF[75]] >>= SF[3], FF[SF[17]] -= SF[3])
-                 } while (FF[SF[17]] > SF[6]);
-                 FF[SF[6]] = -SF[0]
-               } return FF[SF[6]] > -SF[0] && FF[SF[9]].push((FF[SF[75]] | FF[SF[6]] << FF[SF[17]]) & SF[10]), tF(FF[SF[9]])
-         }(rF[FF[SF[2]]]) : oF[FF[SF[2]]]
+                   Ss(ss[ts[10]].push(ss[-ts[72]] & ts[11]), ss[-ts[72]] >>= ts[3], ss[ts[9]] -= ts[3])
+                 } while (ss[ts[9]] > ts[25]);
+                 ss[ts[25]] = -ts[2]
+               } return ss[ts[25]] > -ts[2] && ss[ts[10]].push((ss[-ts[72]] | ss[ts[25]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
+         }(zs[ss[ts[1]]]) : Fs[ss[ts[1]]]
```

#### 5884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42692-L42703` → after: `L41994-L41999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41994-L41999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L41994-L41999) · [Before (L42692-L42703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42692-L42703)

```diff
-       FF[SF[11]] = SF[9], cF(124) in RF && function(...FF) {
-         function cF() {}
-         FF[SF[11]] = SF[2], DF(FF[-SF[79]] = function(...FF) {
-           for (DF(FF[SF[11]] = SF[17], FF[SF[14]] = SF[2], FF[SF[13]] = SF[2], FF[SF[76]] = new cF(SF[2]), FF[SF[50]] = FF[SF[76]], FF[SF[7]] = FF[SF[2]], FF[SF[6]] = FF[SF[0]]); FF[SF[7]] !== SF[77] || FF[SF[6]] !== SF[77];) DF(FF[SF[13]] = (FF[SF[7]] ? FF[SF[7]].val : SF[2]) +  … [truncated]
-           return FF[SF[14]] && (FF[SF[50]].next = new cF(FF[SF[14]])), FF[SF[76]].next
-         }, console.log(FF[-SF[79]]))
-       }(), DF(sF()[cF(SF[24])](pF, FF[SF[2]][SF[80]][SF[2]], SF[2], FF[SF[2]][SF[80]][SF[17]]), sF()[cF(SF[24])](fF, SF[2], SF[2], SF[0]), sF().tB(fF, fF, sF()[cF(126)], FF[SF[0]]));
-       const IF = sF()[cF(SF[81])](pF, fF);
-       sF().pk(MF, pF, fF, -IF);
-       const KF = FF[SF[13]] / SF[69],
-         AF = SF[0] - Math[cF(SF[82])](-FF[SF[17]] * KF);
-       DF(sF()[cF(129)](MF, MF, -AF * FF[SF[2]].Cu / KF), FF[SF[2]][cF(130) + cF(131)](MF))
+       ss[ts[12]] = ts[10], Ss(as()[Ms(ts[74])](Qs, ss[ts[1]][ts[73]][ts[1]], ts[1], ss[ts[1]][ts[73]][ts[30]]), as()[Ms(ts[74])](Ws, ts[1], ts[1], ts[2]), as().dJ(Ws, Ws, as()[Ms(139)], ss[ts[2]]));
+       const qs = as()[Ms(140)](Qs, Ws);
+       as().mo(Es, Qs, Ws, -qs);
+       const Ps = ss[ts[55]] / ts[75],
+         Ys = ts[2] - Math[Ms(141)](-ss[ts[30]] * Ps);
+       Ss(as()[Ms(142)](Es, Es, -Ys * ss[ts[1]].Wb / Ps), ss[ts[1]][Ms(143) + Ms(144)](Es))
```

#### 5885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42706` → after: `L42002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42002) · [Before (L42706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42706)

```diff
-   41384: (FF, cF, IF) => {
+   41446: (ss, Ms, qs) => {
```

#### 5886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42708-L42709` → after: `L42004-L42005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42004-L42005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42004-L42005) · [Before (L42708-L42709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42708-L42709)

```diff
-       c: () => bF,
-       d: () => rF
+       b: () => vs,
+       c: () => zs
```

#### 5887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42712` → after: `L42008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42008) · [Before (L42712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42712)

```diff
-       sF = .001,
+       as = .001,
```

#### 5888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42716-L42719` → after: `L42012-L42015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42012-L42015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42012-L42015) · [Before (L42716-L42719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42716-L42719)

```diff
-       const KF = Math.floor(cF.base[0] + sF),
-         uF = Math.floor(cF.max[0] - sF),
-         iF = Math.floor(cF.base[2] + sF),
-         bF = Math.floor(cF.max[2] - sF);
+       const Ps = Math.floor(Ms.base[0] + as),
+         bs = Math.floor(Ms.max[0] - as),
+         gs = Math.floor(Ms.base[2] + as),
+         vs = Math.floor(Ms.max[2] - as);
```

#### 5889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42725-L42726` → after: `L42021-L42022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42021-L42022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42021-L42022) · [Before (L42725-L42726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42725-L42726)

```diff
-           const iF = Array.isArray(uF) ? uF : AF;
-           for (let FF = 0; FF < iF.length; FF += 6) cF.base[0] < rF + iF[FF + 3] - sF && cF.max[0] > rF + iF[FF] + sF && cF.base[1] < IF + iF[FF + 4] - sF && cF.max[1] > IF + iF[FF + 1] + sF && cF.base[2] < KF + iF[FF + 5] - sF && cF.max[2] > KF + iF[FF + 2] + sF && IF + iF[FF +  … [truncated]
+           const gs = Array.isArray(bs) ? bs : Ys;
+           for (let ss = 0; ss < gs.length; ss += 6) Ms.base[0] < zs + gs[ss + 3] - as && Ms.max[0] > zs + gs[ss] + as && Ms.base[1] < qs + gs[ss + 4] - as && Ms.max[1] > qs + gs[ss + 1] + as && Ms.base[2] < Ps + gs[ss + 5] - as && Ms.max[2] > Ps + gs[ss + 2] + as && qs + gs[ss +  … [truncated]
```

#### 5890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42732-L42736` → after: `L42028-L42032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42028-L42032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42028-L42032) · [Before (L42732-L42736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42732-L42736)

```diff
-       const KF = Math.floor(cF.base[0] + sF),
-         AF = Math.floor(cF.max[0] - sF),
-         uF = Math.floor(cF.base[2] + sF),
-         iF = Math.floor(cF.max[2] - sF);
-       for (let sF = KF; sF <= AF; sF++)
+       const Ps = Math.floor(Ms.base[0] + as),
+         Ys = Math.floor(Ms.max[0] - as),
+         bs = Math.floor(Ms.base[2] + as),
+         gs = Math.floor(Ms.max[2] - as);
+       for (let as = Ps; as <= Ys; as++)
```

#### 5891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42738` → after: `L42034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42034) · [Before (L42738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42738)

```diff
-           if (FF(sF, IF, cF)) return !0;
+           if (ss(as, qs, Ms)) return !0;
```

#### 5892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42743` → after: `L42039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42039) · [Before (L42743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42743)

```diff
-       return FF.r_ && FF.Cu > 0 && FF.depenetrate && null === FF.k_
+       return ss.Q_ && ss.Wb > 0 && ss.depenetrate && null === ss.E_
```

#### 5893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42760` → after: `L42056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42056) · [Before (L42760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42760)

```diff
-       const QF = Math.floor(kF.max[1] - sF);
+       const os = Math.floor(ds.max[1] - as);
```

#### 5894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42766` → after: `L42062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42062) · [Before (L42766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42766)

```diff
-   41352: (FF, cF, IF) => {
+   41411: (ss, Ms, qs) => {
```

#### 5895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42768-L42769` → after: `L42064-L42065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42064-L42065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42064-L42065) · [Before (L42768-L42769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42768-L42769)

```diff
-       c: () => sF,
-       g: () => KF
+       b: () => as,
+       e: () => Ps
```

#### 5896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42772` → after: `L42068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42068) · [Before (L42772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42772)

```diff
-       sF = KF + 1e-4
+       as = Ps + 1e-4
```

#### 5897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42774` → after: `L42070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42070) · [Before (L42774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42774)

```diff
-   40615: (FF, cF, IF) => {
+   40650: (ss, Ms, qs) => {
```

#### 5898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42776-L42777` → after: `L42072-L42073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42072-L42073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42072-L42073) · [Before (L42776-L42777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42776-L42777)

```diff
-       d: () => KF,
-       f: () => AF
+       c: () => Ps,
+       d: () => Ys
```

#### 5899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42784` → after: `L42080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42080) · [Before (L42784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42784)

```diff
-           return void 0 !== sF[KF] ? [cF, KF] : [cF, KF.split(" ").at(-1)]
+           return void 0 !== as[Ps] ? [Ms, Ps] : [Ms, Ps.split(" ").at(-1)]
```

#### 5900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42789` → after: `L42085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42085) · [Before (L42789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42789)

```diff
-         return null !== (cF = sF[this.suffixMapping[FF]]) && void 0 !== cF ? cF : []
+         return null !== (Ms = as[this.suffixMapping[ss]]) && void 0 !== Ms ? Ms : []
```

#### 5901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42792` → after: `L42088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42088) · [Before (L42792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42792)

```diff
-         const sF = [...IF],
+         const as = [...qs],
```

#### 5902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42801` → after: `L42097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42097) · [Before (L42801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42801)

```diff
-           if (0 === sF.length) {
+           if (0 === as.length) {
```

#### 5903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42807-L42808` → after: `L42103-L42104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42103-L42104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42103-L42104) · [Before (L42807-L42808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42807-L42808)

```diff
-           } = AF, IF = sF[Math.floor(FF.next() * sF.length)];
-           cF[IF] = (null !== (oF = cF[IF]) && void 0 !== oF ? oF : 0) + 1, cF[IF] >= iF && sF.splice(sF.indexOf(IF), 1)
+           } = Ys, qs = as[Math.floor(ss.next() * as.length)];
+           Ms[qs] = (null !== (Fs = Ms[qs]) && void 0 !== Fs ? Fs : 0) + 1, Ms[qs] >= gs && as.splice(as.indexOf(qs), 1)
```

#### 5904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42813` → after: `L42109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42109) · [Before (L42813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42813)

```diff
-     const sF = {
+     const as = {
```

#### 5905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42847-L42848` → after: `L42143-L42144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42143-L42144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42143-L42144) · [Before (L42847-L42848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42847-L42848)

```diff
-   36405: () => {},
-   41033: FF => {
+   36387: () => {},
+   41111: ss => {
```

#### 5906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42851` → after: `L42147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42147) · [Before (L42851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42851)

```diff
-   40963: FF => {
+   41014: ss => {
```

#### 5907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42854` → after: `L42150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42150) · [Before (L42854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42854)

```diff
-   40951: FF => {
+   41001: ss => {
```

#### 5908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42857` → after: `L42153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42153) · [Before (L42857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42857)

```diff
-   40966: FF => {
+   41018: ss => {
```

#### 5909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42860` → after: `L42156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42156) · [Before (L42860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42860)

```diff
-   40943: FF => {
+   40999: ss => {
```

#### 5910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42863` → after: `L42159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42159) · [Before (L42863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42863)

```diff
-   40958: FF => {
+   41009: ss => {
```

#### 5911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42866` → after: `L42162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42162) · [Before (L42866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42866)

```diff
-   40936: (FF, cF, IF) => {
+   40994: (ss, Ms, qs) => {
```

#### 5912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42868-L42871` → after: `L42164-L42167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42164-L42167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42164-L42167) · [Before (L42868-L42871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42868-L42871)

```diff
-       e: () => KF,
-       g: () => AF,
-       j: () => sF,
-       m: () => iF,
+       b: () => Ps,
+       f: () => Ys,
+       j: () => as,
+       l: () => gs,
```

#### 5913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42884` → after: `L42180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42180) · [Before (L42884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42884)

```diff
-         nu: 512,
+         fb: 512,
```

#### 5914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42891` → after: `L42187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42187) · [Before (L42891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42891)

```diff
-       sF = 32768,
+       as = 32768,
```

#### 5915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42903` → after: `L42199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L42199) · [Before (L42903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L42903)

```diff
-         ["held", KF.nu],
+         ["held", Ps.fb],
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L4)

```diff
-   6362: (FF, cF, IF) => {
+   6364: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L9-L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L10)

```diff
-       k: () => Nc,
+       i: () => Pq,
+       l: () => wM,
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L18)

```diff
-       D: () => Xc
+       B: () => uM,
+       C: () => lM
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L20-L21)

```diff
-     var KF = IF(2727);
-     const sF = Function.prototype.toString,
+     var Ps = qs(2794);
+     const as = Function.prototype.toString,
```

#### 5. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L59)

```diff
-       return FF === `function ${cF}() { [native code] }` || FF === `function ${cF}() {\n    [native code]\n}`
+       return ss === `function ${Ms}() { [native code] }` || ss === `function ${Ms}() {\n    [native code]\n}`
```

#### 6. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L78)

```diff
-           const FF = uF(sF, uF, []);
+           const ss = bs(as, bs, []);
```

#### 7. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L81)

```diff
-           if ("function" !== typeof zF || "function" !== typeof iF || "function" !== typeof bF || "function" !== typeof oF || "function" !== typeof rF || "function" !== typeof QF || "function" !== typeof GF || !DF(uF(sF, iF, []), "call") || !DF(uF(sF, bF, []), "apply") || !DF(uF( … [truncated]
+           if ("function" !== typeof Os || "function" !== typeof gs || "function" !== typeof vs || "function" !== typeof Fs || "function" !== typeof zs || "function" !== typeof os || "function" !== typeof Xs || !Ss(bs(as, gs, []), "call") || !Ss(bs(as, vs, []), "apply") || !Ss(bs( … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L113)

```diff
-       PF = FF >= 3 ? qF : uF, aF = FF % 3
+       ks = ss >= 3 ? Is : bs, ns = ss % 3
```

#### 9. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L136-L138` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L136-L138) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L136-L138)

```diff
-         KF = IF.length > EF ? EF : IF.length,
-         sF = `#${function(FF,cF){const IF=PF(OF,jF,[cF]);if(null===IF)return"s";const KF=IF[1];if("ProxyObject"===KF)return"p";if(""!==KF)return PF(hF,KF,["bound "])?"b":"n";try{const cF=lF(FF,"name"),IF=void 0!==cF&&PF(HF,cF,["value"])?cF.value:void 0;return"string"===typeof IF& … [truncated]
-       return PF(ZF, WF, [FF, sF]), sF
+         Ps = qs.length > rs ? rs : qs.length,
+         as = `#${function(ss,Ms){const qs=ks(Rs,us,[Ms]);if(null===qs)return"s";const Ps=qs[1];if("ProxyObject"===Ps)return"p";if(""!==Ps)return ks(Cs,Ps,["bound "])?"b":"n";try{const Ms=As(ss,"name"),qs=void 0!==Ms&&ks(fs,Ms,["value"])?Ms.value:void 0;return"string"===typeof qs& … [truncated]
+       return ks(Ns, sM, [ss, as]), as
```

#### 10. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L143-L145` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L143-L145) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L143-L145)

```diff
-       return null === cF ? FF : cF[1]
-     }
-     var cc = IF(2745);
+       return null === Ms ? ss : Ms[1]
+     }
+     var PM = qs(2808);
```

#### 11. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L163)

```diff
-         native: new RegExp(`^function (get )?${IF}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${qs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 12. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L279)

```diff
-         return FI(IF, FF) ? ac(FF, !0) : `${ac(FF,!1)}${vF(IF??cF)}`
+         return qq(qs, ss) ? IM(ss, !0) : `${IM(ss,!1)}${MM(qs??Ms)}`
```

#### 13. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L281)

```diff
-         return `${ac(FF,!1)}${vF(void 0)}`
+         return `${IM(ss,!1)}${MM(void 0)}`
```

#### 14. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L290)

```diff
-       return `wh:${IF}${cF?"-dbg":""}:${KF}`
+       return `wh:${qs}${Ms?"-dbg":""}:${Ps}`
```

#### 15. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L318)

```diff
-       return new Set(tc.filter((cF => cF.tier === FF)).map((FF => `wh:${FF.code}`)))
+       return new Set(UM.filter((Ms => Ms.tier === ss)).map((ss => `wh:${ss.code}`)))
```

#### 16. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L322)

```diff
-       hc = new Set(cc.b),
+       eM = new Set(PM.d),
```

#### 17. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L421)

```diff
-             inSecureContext: sF
+             inSecureContext: as
```

#### 18. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L423)

```diff
-           if (!uF) return !(sF && !0 === globalThis.isSecureContext);
+           if (!bs) return !(as && !0 === globalThis.isSecureContext);
```

#### 19. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L441)

```diff
-       const cF = `wh:${FF.code}`;
+       const Ms = `wh:${ss.code}`;
```

#### 20. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L444)

```diff
-         return `${cF}${vF(iI(FF))}`
+         return `${Ms}${MM(Fq(ss))}`
```

#### 21. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L446)

```diff
-         return `${cF}${vF(void 0)}`
+         return `${Ms}${MM(void 0)}`
```

#### 22. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L481)

```diff
-             cF((0, cc.h)());
+             Ms((0, PM.q)());
```

#### 23. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/99.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/99.js#L503-L504)

```diff
-       const FF = (0, KF.p)();
-       return null === FF ? null : `wn:${FF}`
+       const ss = (0, Ps.t)();
+       return null === ss ? null : `wn:${ss}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (276 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   44491: (FF, cF, IF) => {
+   44606: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L17)

```diff
-     var KF = IF(44494),
-       sF = IF(40990);
-     class AF extends((0, KF.h)(sF.b)) {}(0, KF.i)(sF.b, AF);
-     var uF = IF(40321);
-     class iF extends((0, KF.h)(uF.h)) {}(0, KF.i)(uF.h, iF);
-     var bF = IF(40833);
-     class oF extends((0, KF.h)(bF.i)) {}(0, KF.i)(bF.i, oF);
+     var Ps = qs(44612),
+       as = qs(41048);
+     class Ys extends((0, Ps.e)(as.b)) {}(0, Ps.h)(as.b, Ys);
+     var bs = qs(40318);
+     class gs extends((0, Ps.e)(bs.i)) {}(0, Ps.h)(bs.i, gs);
+     var vs = qs(40888);
+     class Fs extends((0, Ps.e)(vs.c)) {}(0, Ps.h)(vs.c, Fs);
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L19-L21) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L19-L21)

```diff
-       GF = IF(43718),
-       kF = IF(40337);
-     class QF extends((0, KF.h)(kF.e)) {
+       Xs = qs(43793),
+       ds = qs(40335);
+     class os extends((0, Ps.e)(ds.i)) {
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(FF, cF, IF), (0, rF.l)(FF)
+         super(ss, Ms, qs), (0, zs.h)(ss)
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, rF.p)(this._material), super.dispose(FF)
+         (0, zs.i)(this._material), super.dispose(ss)
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, KF.i)(kF.e, QF), (0, kF.h)({
-       disableUnusedSpecularTerm: KF.d,
+     }(0, Ps.h)(ds.i, os), (0, ds.k)({
+       disableUnusedSpecularTerm: Ps.c,
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L36` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L36) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L36)

```diff
-     var YF = IF(41728);
-     class zF extends((0, KF.h)(YF.f)) {}(0, KF.i)(YF.f, zF);
-     var BF = IF(41839),
-       JF = IF(40188),
-       SF = IF(41114),
+     var Bs = qs(41795);
+     class Os extends((0, Ps.e)(Bs.g)) {}(0, Ps.h)(Bs.g, Os);
+     var is = qs(41895),
+       Ds = qs(40202),
+       ts = qs(41174),
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L38-L41` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L38-L41) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L38-L41)

```diff
-     class tF extends((0, KF.h)(BF.d)) {}(0, KF.i)(BF.d, tF);
-     class RF extends((0, KF.h)(JF.c)) {}(0, KF.i)(JF.c, RF);
-     class pF extends((0, KF.h)(SF.n)) {}(0, KF.i)(SF.n, pF);
-     class fF extends((0, KF.h)(VF.d)) {}(0, KF.i)(VF.d, fF)
+     class Zs extends((0, Ps.e)(is.b)) {}(0, Ps.h)(is.b, Zs);
+     class Us extends((0, Ps.e)(Ds.e)) {}(0, Ps.h)(Ds.e, Us);
+     class Qs extends((0, Ps.e)(ts.k)) {}(0, Ps.h)(ts.k, Qs);
+     class Ws extends((0, Ps.e)(Gs.e)) {}(0, Ps.h)(Gs.e, Ws)
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   56379: (FF, cF, IF) => {
+   56464: (ss, Ms, qs) => {
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var KF = IF(56385),
-       sF = (IF(43441), IF(44488), IF(43935), IF(56393)),
-       AF = IF(40175),
-       uF = IF(40068),
-       iF = IF(56410),
-       bF = IF(56419),
-       oF = IF(40253),
-       rF = (IF(44494), IF(56429)),
-       GF = IF(56427),
-       kF = IF(41758),
-       QF = IF(56433),
-       YF = IF(43316),
-       zF = IF(41739);
+     var Ps = qs(56469),
+       as = (qs(43505), qs(44601), qs(44018), qs(56475)),
+       Ys = qs(40192),
+       bs = qs(40063),
+       gs = qs(56491),
+       vs = qs(56493),
+       Fs = qs(40260),
+       zs = (qs(44612), qs(56509)),
+       Xs = qs(56501),
+       ds = qs(41822),
+       os = qs(56516),
+       Bs = qs(43379),
+       Os = qs(41813);
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       SF = zF.s,
+       ts = Os.t,
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((sF, AF) => `(${((FF,cF,IF)=>0===cF?`${FF} < 1`:cF===IF-1?`${FF} >= ${cF}`:`${FF} == ${cF}`)(FF,AF,cF)} ? ${IF(AF)} : ${KF})`)).join("\n\t\t+ "),
-       RF = (FF, cF, IF) => `vec4 ${FF}(int i) {\n\treturn ${tF("i",IF,(FF=>`gpuParticleSystem[${cF+FF}]`),"vec4(0.0)")};\n}\n`,
-       pF = `\n${RF("colorPositionsAt",VF(SF.colorPositions),zF.c/4)}\n${RF("color1At",VF(SF.color1),zF.c)}\n${RF("color2At",VF(SF.color2),zF.c)}\n${RF("velocityAt",VF(SF.TB),zF.c)}\n${RF("remapStopAt",VF(SF.remap),zF.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${tF("j",4,(F … [truncated]
-       fF = (FF, cF, IF, KF) => FF ? `${IF}(${KF})` : `gpuParticleSystem[${cF} + ${KF}]`,
-       MF = FF => `gpuParticleSystem[${FF>>2}].${"xyzw"[3&FF]}`,
-       eF = FF => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${zF.c}\n#define COLOR_POSITIONS ${VF(SF.colorPositions)}\n#define COLOR1 ${VF(SF.color1)}\n#define COLOR2 ${VF(SF.color2)}\n#define VELOCITY ${VF(SF.TB)}\n#define R … [truncated]
+       }, ((as, Ys) => `(${((ss,Ms,qs)=>0===Ms?`${ss} < 1`:Ms===qs-1?`${ss} >= ${Ms}`:`${ss} == ${Ms}`)(ss,Ys,Ms)} ? ${qs(Ys)} : ${Ps})`)).join("\n\t\t+ "),
+       Us = (ss, Ms, qs) => `vec4 ${ss}(int i) {\n\treturn ${Zs("i",qs,(ss=>`gpuParticleSystem[${Ms+ss}]`),"vec4(0.0)")};\n}\n`,
+       Qs = `\n${Us("colorPositionsAt",Gs(ts.colorPositions),Os.c/4)}\n${Us("color1At",Gs(ts.color1),Os.c)}\n${Us("color2At",Gs(ts.color2),Os.c)}\n${Us("velocityAt",Gs(ts.WJ),Os.c)}\n${Us("remapStopAt",Gs(ts.remap),Os.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Zs("j",4,(s … [truncated]
+       Ws = (ss, Ms, qs, Ps) => ss ? `${qs}(${Ps})` : `gpuParticleSystem[${Ms} + ${Ps}]`,
+       Es = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
+       cs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Os.c}\n#define COLOR_POSITIONS ${Gs(ts.colorPositions)}\n#define COLOR1 ${Gs(ts.color1)}\n#define COLOR2 ${Gs(ts.color2)}\n#define VELOCITY ${Gs(ts.WJ)}\n#define R … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     YF.e.ShadersStore[`${BF}VertexShader`] = eF(!1), YF.e.ShadersStore[`${BF}PixelShader`] = DF, YF.e.ShadersStore[`${JF}VertexShader`] = eF(!0), YF.e.ShadersStore[`${JF}PixelShader`] = DF;
+     Bs.e.ShadersStore[`${is}VertexShader`] = cs(!1), Bs.e.ShadersStore[`${is}PixelShader`] = Ss, Bs.e.ShadersStore[`${Ds}VertexShader`] = cs(!0), Bs.e.ShadersStore[`${Ds}PixelShader`] = Ss;
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L80` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L80) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L80)

```diff
-     var xF = IF(41737),
-       aF = IF(56438);
-     class qF extends xF.e {
+     var Ks = qs(41806),
+       ns = qs(56519);
+     class Is extends Ks.d {
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(FF, cF, IF), this.renderer = IF, this.bB = KF, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(zF.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(ss, Ms, qs), this.renderer = qs, this.mO = Ps, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Os.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L87)

```diff
-           const sF = this.ring.recordBits;
+           const as = this.ring.recordBits;
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L91)

```diff
-             KF.texSubImage2D(KF.TEXTURE_2D, 0, AF % zF.n * 4, FF, 4 * (IF - AF), 1, KF.RGBA_INTEGER, KF.UNSIGNED_INT, sF, AF * zF.f), AF = IF
+             Ps.texSubImage2D(Ps.TEXTURE_2D, 0, Ys % Os.n * 4, ss, 4 * (qs - Ys), 1, Ps.RGBA_INTEGER, Ps.UNSIGNED_INT, as, Ys * Os.e), Ys = qs
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L95-L96) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L95-L96)

```diff
-         const sF = KF.gY();
-         this.engine = sF;
+         const as = Ps.hB();
+         this.engine = as;
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L99)

```diff
-         this.records = sF.createRawTexture(null, 4 * uF, Math.ceil(AF / uF), rF.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, rF.c.TEXTURE_NEAREST_SAMPLINGMODE, null, rF.c.TEXTURETYPE_UNSIGNED_INTEGER)
+         this.records = as.createRawTexture(null, 4 * bs, Math.ceil(Ys / bs), zs.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, zs.b.TEXTURE_NEAREST_SAMPLINGMODE, null, zs.b.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.bB.getAnimationRatio() || 1;
-         const cF = this.bB.getFrameId();
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.mO.getAnimationRatio() || 1;
+         const Ms = this.mO.getFrameId();
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L117)

```diff
-         for (const IF of zF.r) this.uniforms[IF] = this.uniformBits[IF];
+         for (const qs of Os.s) this.uniforms[qs] = this.uniformBits[qs];
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, aF.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (cF = this.ramp) || void 0 === cF || cF.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = GF.d.CreateRGBATexture(this.rampTexels.texels, zF.j, … [truncated]
+         (0, ns.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Ms = this.ramp) || void 0 === Ms || Ms.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Xs.c.CreateRGBATexture(this.rampTexels.texels, Os.k, … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.bB = FF, this.reportFailure = cF, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = BF, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.mO = ss, this.reportFailure = Ms, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = is, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === KF && null !== IF ? (console.warn(`GPU particles link their fallback here: ${IF}`), this.reportFailure(IF, !0)) : null !== KF && this.fail(KF === PF ? PF : null !== IF && void 0 !== IF ? IF : KF)
+         null === Ps && null !== qs ? (console.warn(`GPU particles link their fallback here: ${qs}`), this.reportFailure(qs, !0)) : null !== Ps && this.fail(Ps === ks ? ks : null !== qs && void 0 !== qs ? qs : Ps)
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L136-L138` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L136-L138) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L136-L138)

```diff
-         cF > IF && this.warnOnce(`capacity:${FF}`, `particle system ${FF} holds ${IF} particles, not ${cF}: its records texture's limit`);
-         const KF = new qF(FF, Math.min(cF, IF), this, this.bB);
-         return this.bB.addParticleSystem(KF), KF
+         Ms > qs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${qs} particles, not ${Ms}: its records texture's limit`);
+         const Ps = new Is(ss, Math.min(Ms, qs), this, this.mO);
+         return this.mO.addParticleSystem(Ps), Ps
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const KF of (0, kF.j)(FF.blendMode))
+         for (const Ps of (0, ds.m)(ss.blendMode))
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.bB._toBeDisposed.push(FF)
+         this.mO._toBeDisposed.push(ss)
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.bB.removeParticleSystem(FF), FF.releaseGl()
+         this.mO.removeParticleSystem(ss), ss.releaseGl()
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158-L159` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L158-L159) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L158-L159)

```diff
-           bB: KF,
-           frame: sF
+           mO: Ps,
+           frame: as
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L161)

```diff
-         FF.prepareDraw(this.warnOnce), FF.drawOffset(sF, 0), sF[3] = FF.drawTime();
+         ss.prepareDraw(this.warnOnce), ss.drawOffset(as, 0), as[3] = ss.drawTime();
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           iF = null !== (cF = FF.ramp) && void 0 !== cF ? cF : this.whiteRamp;
+           gs = null !== (Ms = ss.ramp) && void 0 !== Ms ? Ms : this.whiteRamp;
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const bF of (0, kF.j)(FF.blendMode)) {
+         for (const vs of (0, ds.m)(ss.blendMode)) {
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           IF.enableEffect(cF), cF.setTexture("gpuParticleTexture", FF.texture.mirror), cF.setTexture("gpuParticleRampTexture", iF), cF._bindTexture("gpuParticleRecords", FF.records), cF.setMatrix("gpuParticleView", KF.getViewMatrix()), cF.setMatrix("gpuParticleProjection", KF.get … [truncated]
+           qs.enableEffect(Ms), Ms.setTexture("gpuParticleTexture", ss.texture.mirror), Ms.setTexture("gpuParticleRampTexture", gs), Ms._bindTexture("gpuParticleRecords", ss.records), Ms.setMatrix("gpuParticleView", Ps.getViewMatrix()), Ms.setMatrix("gpuParticleProjection", Ps.get … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return IF.setAlphaMode(rF.c.ALPHA_DISABLE), uF
+         return qs.setAlphaMode(zs.b.ALPHA_DISABLE), bs
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L185)

```diff
-           for (const [KF, sF] of [
+           for (const [Ps, as] of [
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L189-L190` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L189-L190) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L189-L190)

```diff
-             const cF = sF && !FF.getShaderParameter(sF, FF.COMPILE_STATUS) ? FF.getShaderInfoLog(sF) : null;
-             if (cF) return `${KF} ${cF}`
+             const Ms = as && !ss.getShaderParameter(as, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(as) : null;
+             if (Ms) return `${Ps} ${Ms}`
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return FF === kF.c ? this.multiplyEffect : this.effect
+         return ss === ds.e ? this.multiplyEffect : this.effect
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           FF === this.shader && this.programFailed(null !== (KF = this.gl()) && void 0 !== KF && KF.isContextLost() ? PF : function(FF) {
+           ss === this.shader && this.programFailed(null !== (Ps = this.gl()) && void 0 !== Ps && Ps.isContextLost() ? ks : function(ss) {
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L211)

```diff
-         this.linkingPair ? this.pairFailure ??= FF : this.fail(FF)
+         this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${FF}`), this.reportFailure(FF, !1);
-           for (const FF of this.bB.uC.slice()) FF instanceof qF && FF.disposeOnStop && FF.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
+           for (const ss of this.mO.DH.slice()) ss instanceof Is && ss.disposeOnStop && ss.dispose()
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var dF = IF(43286);
-     class XF extends dF.d {
+     var Ls = qs(43349);
+     class Ts extends Ls.b {
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var HF = IF(43655),
-       OF = IF(44479),
-       UF = IF(43413),
-       hF = IF(43614),
-       mF = IF(43608),
-       nF = IF(43543),
-       ZF = IF(44545),
-       jF = IF(40513),
-       NF = IF(56440),
-       wF = IF(56447),
-       EF = IF(56451),
-       gF = IF(43571),
-       WF = IF(4547),
-       vF = IF(40395),
-       Fc = IF(43782),
-       cc = IF(40470),
- ... (1 more removed lines; see GitHub link above)
+     var fs = qs(43739),
+       Rs = qs(44585),
+       ys = qs(43473),
+       Cs = qs(43705),
+       es = qs(43696),
+       hs = qs(43624),
+       Ns = qs(44650),
+       us = qs(40529),
+       Vs = qs(56527),
+       ws = qs(56536),
+       rs = qs(56544),
+       ms = qs(43646),
+       sM = qs(4558),
+       MM = qs(40405),
+       qM = qs(43849),
+       PM = qs(40485),
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L254)

```diff
-       const cF = FF.dL;
+       const Ms = ss.iH;
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258-L259` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L258-L259) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L258-L259)

```diff
-           sF = KF.Kz();
-         if (!sF || !sF.isReadyForSubMesh(FF, KF, !1)) return !0
+           as = Ps.rB();
+         if (!as || !as.isReadyForSubMesh(ss, Ps, !1)) return !0
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.Nk = FF, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, cF.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.Wd = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Ms.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           Nk: KF
-         } = this, sF = null === (cF = KF.sL) || void 0 === cF ? void 0 : cF.visibility;
-         if (!sF || !FF || KF.UG.tz) return !1;
-         if (!(KF.NG.boF[0] >= cc.f)) return !1;
+           Wd: Ps
+         } = this, as = null === (Ms = Ps.uE) || void 0 === Ms ? void 0 : Ms.visibility;
+         if (!as || !ss || Ps.OX.dO) return !1;
+         if (!(Ps.ZX.CFs[0] >= PM.d)) return !1;
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const uF = KF.rQ,
+         const bs = Ps.Cd,
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return bF[0] = iF.x + uF[0], bF[1] = iF.y + uF[1], bF[2] = iF.z + uF[2], !!sF.eyeClear(bF[0], bF[1], bF[2], FF.minZ, AF, KF.NG) && (this.vis = sF, this.passable.clear(), this.count = 0, !0)
+         return vs[0] = gs.x + bs[0], vs[1] = gs.y + bs[1], vs[2] = gs.z + bs[2], !!as.eyeClear(vs[0], vs[1], vs[2], ss.minZ, Ys, Ps.ZX) && (this.vis = as, this.passable.clear(), this.count = 0, !0)
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L301)

```diff
-           meshes: sF,
+           meshes: as,
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           NG: iF
-         } = this.Nk, [bF, oF] = iF.boF, rF = null !== IF && IF.update(KF[0], KF[1], KF[2], iF.PG, bF, oF, this.passable);
+           ZX: gs
+         } = this.Wd, [vs, Fs] = gs.CFs, zs = null !== qs && qs.update(Ps[0], Ps[1], Ps[2], gs.gX, vs, Fs, this.passable);
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L309)

```diff
-           const KF = sF[kF];
+           const Ps = as[ds];
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           gF.f.prototype.push.call(FF, KF)
+           ms.e.prototype.push.call(ss, Ps)
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L319)

```diff
-         sF.fill(null, 0, AF), this.count = 0, this.vis = null, this.culled = GF
+         as.fill(null, 0, Ys), this.count = 0, this.vis = null, this.culled = Xs
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var Ac = IF(40450),
-       uc = IF(40401),
-       ic = IF(43757),
-       bc = IF(56454),
-       oc = IF(43762),
-       rc = IF(43675);
+     var gM = qs(40477),
+       vM = qs(40416),
+       FM = qs(43825),
+       zM = qs(56547),
+       XM = qs(43834),
+       dM = qs(43753);
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!cF || !0 !== cF[vF.o]) return;
-       const IF = cF[vF.v],
+       if (!Ms || !0 !== Ms[MM.p]) return;
+       const qs = Ms[MM.t],
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L345-L346)

```diff
-       const sF = IF.entries.indexOf(FF);
-       sF >= 0 && (KF[sF] = 0)
+       const as = qs.entries.indexOf(ss);
+       as >= 0 && (Ps[as] = 0)
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const cF = FF.dL;
+       const Ms = ss.iH;
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const FF = cF[IF].Kz();
+         const ss = Ms[qs].rB();
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const FF = cF[IF].Kz();
+         const ss = Ms[qs].rB();
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof IF) throw new Error(`terrainDrawState: Babylon has no ${cF} to hook`);
+       if ("function" !== typeof qs) throw new Error(`terrainDrawState: Babylon has no ${Ms} to hook`);
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L370-L371)

```diff
-     function tc(FF, cF, IF, KF, sF) {
-       const AF = IF.NG.PG,
+     function UM(ss, Ms, qs, Ps, as) {
+       const Ys = qs.ZX.gX,
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         oF = new Ac.d(AF, FF.gY());
+         Fs = new gM.c(Ys, ss.hB());
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (Sc.has(FF) || (Sc.add(FF), FF.onContextLostObservable.add(Yc), FF.EY.add(Yc)), Jc) return;
+         if (GM.has(ss) || (GM.add(ss), ss.onContextLostObservable.add(JM), ss.eB.add(JM)), tM) return;
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L379)

```diff
-         const cF = bc.b.prototype,
+         const Ms = zM.c.prototype,
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L394` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L394) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L394)

```diff
-         const sF = Vc(oc.e.prototype, "resetDrawCache");
-         oc.e.prototype.resetDrawCache = function(FF, cF) {
-           sF.call(this, FF, cF), zc(this.getMesh())
+         const as = ZM(XM.c.prototype, "resetDrawCache");
+         XM.c.prototype.resetDrawCache = function(ss, Ms) {
+           as.call(this, ss, Ms), iM(this.getMesh())
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const AF = ic.c.prototype,
+         const Ys = FM.b.prototype,
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(FF.gY());
+       }(ss.hB());
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             IF = FF.zoF[0],
-             KF = FF.zoF[1];
+             qs = ss.rFs[0],
+             Ps = ss.rFs[1];
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L438-L439` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L438-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L438-L439)

```diff
-           const sF = cF.blocks,
-             AF = bF.TG(FF.activeCamera),
+           const as = Ms.blocks,
+             Ys = vs.vX(ss.activeCamera),
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const cF = FF.gY().currentRenderPassId;
+             const Ms = ss.hB().currentRenderPassId;
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L447)

```diff
-           sF.length > 0 && function(FF, cF) {
+           as.length > 0 && function(ss, Ms) {
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L450-L451) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L450-L451)

```diff
-                 sF = KF.normal;
-               cF[4 * IF] = sF.x, cF[4 * IF + 1] = sF.y, cF[4 * IF + 2] = sF.z, cF[4 * IF + 3] = KF.d
+                 as = Ps.normal;
+               Ms[4 * qs] = as.x, Ms[4 * qs + 1] = as.y, Ms[4 * qs + 2] = as.z, Ms[4 * qs + 3] = Ps.d
```

#### 73. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L457-L459` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L457-L459) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L457-L459)

```diff
-           for (let FF = 0; FF < sF.length; FF++) {
-             const cF = sF[FF];
-             if (!Fc.d.IsInFrustum(cF.zoF, KF)) continue;
+           for (let ss = 0; ss < as.length; ss++) {
+             const Ms = as[ss];
+             if (!qM.b.IsInFrustum(Ms.rFs, Ps)) continue;
```

#### 74. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L464)

```diff
-                 sF = cF._noaTerrain;
+                 as = Ms._noaTerrain;
```

#### 75. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (uF && KF[cF] === oF) QF && 1 === sF[cF] && Kc(kF) && 0, bF.see(kF, 1 === sF[cF] ? GF : -1);
+                 if (bs && Ps[Ms] === Fs) os && 1 === as[Ms] && YM(ds) && 0, vs.see(ds, 1 === as[Ms] ? Xs : -1);
```

#### 76. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L473)

```diff
-                   sF[cF] = FF ? 1 : 0;
+                   as[Ms] = ss ? 1 : 0;
```

#### 77. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else AF ? tF(kF, GF, !0 === kF.metadata[uc.j]) : gF.f.prototype.push.call(IF, kF)
+                 } else Ys ? Zs(ds, Xs, !0 === ds.metadata[vM.j]) : ms.e.prototype.push.call(qs, ds)
```

#### 78. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const AF = cF.YoF;
+         const Ys = Ms.wFs;
```

#### 79. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           cF.isEnabled() && gF.f.prototype.push.call(KF, cF)
+           Ms.isEnabled() && ms.e.prototype.push.call(Ps, Ms)
```

#### 80. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L488)

```diff
-         return sF(KF, IF), KF
+         return as(Ps, qs), Ps
```

#### 81. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L492` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L492) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L492)

```diff
-         BoF: () => bF.culled,
-         tuF: (FF, cF) => {
-           const sF = Math.floor(cF[0] / AF),
+         jFs: () => vs.culled,
+         Vbs: (ss, Ms) => {
+           const as = Math.floor(Ms[0] / Ys),
```

#### 82. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             oF = `${sF}|${iF}|${bF}`;
+             Fs = `${as}|${gs}|${vs}`;
```

#### 83. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             IF.ksF([sF * AF - 1, iF * AF - 1, bF * AF - 1], null, FF), rF = Object.assign(KF(FF, AF + 2), {
-               JoF: oF,
-               SoF: 0,
+             qs.Tas([as * Ys - 1, gs * Ys - 1, vs * Ys - 1], null, ss), zs = Object.assign(Ps(ss, Ys + 2), {
+               mFs: Fs,
+               szs: 0,
```

#### 84. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), VF(rF), QF[rF._noaSlot] = (0, WF.j)(sF, iF, bF), YF[3 * rF._noaSlot] = sF, YF[3 * rF._noaSlot + 1] = iF, YF[3 * rF._noaSlot + 2] = bF, uF.set(oF, rF)
+             }), Gs(zs), os[zs._noaSlot] = (0, sM.l)(as, gs, vs), Bs[3 * zs._noaSlot] = as, Bs[3 * zs._noaSlot + 1] = gs, Bs[3 * zs._noaSlot + 2] = vs, bs.set(Fs, zs)
```

#### 85. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           rF.SoF++, FF.metadata[vF.y] = rF
+           zs.szs++, ss.metadata[MM.x] = zs
```

#### 86. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511)

```diff
-         uE: FF => {
-           const cF = FF.metadata[vF.y];
-           cF && (cF.SoF--, cF.SoF <= 0 && (uF.delete(cF.JoF), BF.push(cF._noaSlot)), FF.metadata[vF.y] = null)
+         tV: ss => {
+           const Ms = ss.metadata[MM.x];
+           Ms && (Ms.szs--, Ms.szs <= 0 && (bs.delete(Ms.mFs), is.push(Ms._noaSlot)), ss.metadata[MM.x] = null)
```

#### 87. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         QoF: (FF, cF) => {
+         VFs: (ss, Ms) => {
```

#### 88. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L515)

```diff
-             KF = cF.metadata[vF.y];
+             Ps = Ms.metadata[MM.x];
```

#### 89. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L521-L522) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L521-L522)

```diff
-             sF = KF.indexOf(cF);
-           if (sF < 0) return;
+             as = Ps.indexOf(Ms);
+           if (as < 0) return;
```

#### 90. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L527)

```diff
-           KF[sF] = KF[bF], AF[sF] = AF[bF], uF[sF] = uF[bF], iF[sF] = iF[bF], KF.pop(), AF.pop(), uF.pop(), iF.pop()
+           Ps[as] = Ps[vs], Ys[as] = Ys[vs], bs[as] = bs[vs], gs[as] = gs[vs], Ps.pop(), Ys.pop(), bs.pop(), gs.pop()
```

#### 91. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         EIF: FF => {
+         oPs: ss => {
```

#### 92. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             cF.ioF.VoF(FF), cF.uoF.VoF(FF);
-             for (const IF of cF.zoF) IF.VoF(FF);
+             Ms.yFs.Mzs(ss), Ms.RFs.Mzs(ss);
+             for (const qs of Ms.rFs) qs.Mzs(ss);
```

#### 93. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L545)

```diff
-         sF = FF[cF + 1],
+         as = ss[Ms + 1],
```

#### 94. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(FF * (FF >= 0 ? uF : KF) + cF * (cF >= 0 ? iF : sF) + rF * (rF >= 0 ? bF : AF) + IF[oF + 3] >= 0)) return !1
+         if (!(ss * (ss >= 0 ? bs : Ps) + Ms * (Ms >= 0 ? gs : as) + zs * (zs >= 0 ? vs : Ys) + qs[Fs + 3] >= 0)) return !1
```

#### 95. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var fc = IF(40767);
+     var EM = qs(40813);
```

#### 96. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L565` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L565) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L565)

```diff
-         var IF = FF.bB;
-         IF.cuF(new EF.b(IF));
-         var KF = new NF.e(bF);
-         IF.RoF = KF, KF.blocks = [];
-         var sF, AF = {},
+         var qs = ss.mO;
+         qs.Ebs(new rs.d(qs));
+         var Ps = new Vs.d(vs);
+         qs.Pzs = Ps, Ps.blocks = [];
+         var as, Ys = {},
```

#### 97. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = iF, this.BoF = () => sF.BoF(), this.EIF = FF => {
-           rF(KF, FF), sF.EIF(FF)
-         }, this.tuF = (cF, IF, uF) => {
+         this.textPlanes = gs, this.jFs = () => as.jFs(), this.oPs = ss => {
+           zs(Ps, ss), as.oPs(ss)
+         }, this.Vbs = (Ms, qs, bs) => {
```

#### 98. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!cF.metadata[vF.v] && !cF.metadata[vF.m]) {
+           if (!Ms.metadata[MM.t] && !Ms.metadata[MM.m]) {
```

#### 99. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573-L574` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L573-L574) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L573-L574)

```diff
-               var bF = KF.YoF;
-               if (cF.metadata[vF.D] && !cF.parent) {
+               var vs = Ps.wFs;
+               if (Ms.metadata[MM.F] && !Ms.parent) {
```

#### 100. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var rF = cF.iW().foF;
-                 cF.metadata[vF.H] = rF.center.length() + rF.radius, cF.WY = !0
+                 var zs = Ms.mw().Yzs;
+                 Ms.metadata[MM.J] = zs.center.length() + zs.radius, Ms.NB = !0
```

#### 101. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return bF.push(cF), cF.metadata[vF.g] = bF, void(cF.metadata[vF.m] = !0)
+               return vs.push(Ms), Ms.metadata[MM.h] = vs, void(Ms.metadata[MM.m] = !0)
```

#### 102. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               FF.Nk.ksF(JF, null, SF), BF = GF(SF, oF), KF.blocks.push(BF), AF[zF] = BF, BF.JoF = zF
+               ss.Wd.Tas(Ds, null, ts), is = Xs(ts, Fs), Ps.blocks.push(is), Ys[Os] = is, is.mFs = Os
```

#### 103. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             sF.tuF(cF, uF), sF.QoF(BF, cF), BF.SoF = (BF.SoF || 0) + 1, cF.metadata[vF.v] = BF, cF.metadata[vF.o] = !0, cF.WY = !0
+             as.Vbs(Ms, bs), as.VFs(is, Ms), is.szs = (is.szs || 0) + 1, Ms.metadata[MM.t] = is, Ms.metadata[MM.p] = !0, Ms.NB = !0
```

#### 104. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.uE = FF => {
+         }, this.tV = ss => {
```

#### 105. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597)

```diff
-             FF.metadata[vF.m] && ((0, WF.q)(FF.metadata[vF.g], FF), FF.metadata[vF.m] = !1), FF.metadata[vF.g] === iF && (FF.WY = !1), FF.metadata[vF.g] = void 0, FF.metadata[vF.H] = void 0;
-             var cF = FF.metadata[vF.v];
-             cF && cF.entries && (FF.metadata[vF.o] && sF.removeEntry(cF, FF), cF.SoF--, cF.SoF <= 0 && (delete AF[cF.JoF], (0, WF.q)(KF.blocks, cF))), sF.uE(FF), FF.metadata[vF.v] = null, FF.metadata[vF.o] = !1
+             ss.metadata[MM.m] && ((0, sM.n)(ss.metadata[MM.h], ss), ss.metadata[MM.m] = !1), ss.metadata[MM.h] === gs && (ss.NB = !1), ss.metadata[MM.h] = void 0, ss.metadata[MM.J] = void 0;
+             var Ms = ss.metadata[MM.t];
+             Ms && Ms.entries && (ss.metadata[MM.p] && as.removeEntry(Ms, ss), Ms.szs--, Ms.szs <= 0 && (delete Ys[Ms.mFs], (0, sM.n)(Ps.blocks, Ms))), as.tV(ss), ss.metadata[MM.t] = null, ss.metadata[MM.p] = !1
```

#### 106. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.xIF = function(FF) {
+         }, this.Nqs = function(ss) {
```

#### 107. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L601-L604` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604)

```diff
-           if (FF.metadata[vF.v]) {
-             if (FF.metadata[vF.o] === cF) return;
-             var IF = FF.metadata[vF.v];
-             IF && IF.entries && (cF ? sF.QoF(IF, FF) : sF.removeEntry(IF, FF)), FF.metadata[vF.o] = cF
+           if (ss.metadata[MM.t]) {
+             if (ss.metadata[MM.p] === Ms) return;
+             var qs = ss.metadata[MM.t];
+             qs && qs.entries && (Ms ? as.VFs(qs, ss) : as.removeEntry(qs, ss)), ss.metadata[MM.p] = Ms
```

#### 108. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L607-L608` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L607-L608) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L607-L608)

```diff
-             var AF = FF.metadata[vF.g] || KF.YoF;
-             cF ? AF.push(FF) : (0, WF.q)(AF, FF), FF.metadata[vF.m] = cF
+             var Ys = ss.metadata[MM.h] || Ps.wFs;
+             Ms ? Ys.push(ss) : (0, sM.n)(Ys, ss), ss.metadata[MM.m] = Ms
```

#### 109. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           oF = cF * FF.Nk.NG.PG,
+           Fs = Ms * ss.Wd.ZX.gX,
```

#### 110. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               FF.ioF.VoF(cF), FF.uoF.VoF(cF), FF.zoF.forEach((FF => FF.VoF(cF))), FF.blocks && rF(FF, cF)
+               ss.yFs.Mzs(Ms), ss.RFs.Mzs(Ms), ss.rFs.forEach((ss => ss.Mzs(Ms))), ss.blocks && zs(ss, Ms)
```

#### 111. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L621` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L621) · [Before (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L621)

```diff
-             var IF = new uF.vY(FF[0], FF[1], FF[2]),
-               KF = new uF.vY(FF[0] + cF, FF[1] + cF, FF[2] + cF);
-             return new wF.e(IF, KF, void 0, void 0, void 0, bF)
+             var qs = new bs.uB(ss[0], ss[1], ss[2]),
+               Ps = new bs.uB(ss[0] + Ms, ss[1] + Ms, ss[2] + Ms);
+             return new ws.b(qs, Ps, void 0, void 0, void 0, vs)
```

#### 112. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         sF = tc(IF, KF, FF.Nk, GF, ((FF, cF) => {
+         as = UM(qs, Ps, ss.Wd, Xs, ((ss, Ms) => {
```

#### 113. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             KF.isEnabled(!1) && ((0, fc.c)(KF, cF) && gF.f.prototype.push.call(FF, KF))
+             Ps.isEnabled(!1) && ((0, EM.c)(Ps, Ms) && ms.e.prototype.push.call(ss, Ps))
```

#### 114. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636-L637` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L636-L637) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L636-L637)

```diff
-         GcF: KF,
-         fov: sF,
+         cMs: Ps,
+         fov: as,
```

#### 115. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = FF.model.rcF, iF = FF.aoF;
-       iF.position.gIF(cF[0], cF[1], cF[2]), iF.rotation.gIF(IF[0], IF[1], IF[2]);
+       } = ss.model.EMs, gs = ss.dzs;
+       gs.position.BPs(Ms[0], Ms[1], Ms[2]), gs.rotation.BPs(qs[0], qs[1], qs[2]);
```

#### 116. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       bF.position.gIF(KF[0], KF[1], KF[2]), bF.fov = sF, bF.minZ = AF, bF.maxZ = uF
+       vs.position.BPs(Ps[0], Ps[1], Ps[2]), vs.fov = as, vs.minZ = Ys, vs.maxZ = bs
```

#### 117. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const cF = FF.gY(),
+       const Ms = ss.hB(),
```

#### 118. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650-L657` → after: `L650-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L650-L657) · [Before (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L650-L657)

```diff
-       if (!KF || IF.Lz < 2 || cF.RuF || KF.getParameter(KF.DEPTH_BITS) < 24) return !1;
-       const sF = FF._renderingManager,
-         AF = sF.getRenderingGroup(-1),
-         uF = sF.getRenderingGroup(0),
-         iF = hF.c.prototype.render;
-       return AF.render = function(FF, cF, IF, KF, sF, AF, bF, oF, rF) {
-         (FF || uF._empty) && iF.call(this, FF, cF, IF, KF, sF, AF, bF, oF, rF)
-       }, uF.render = function(FF, IF, sF, uF) {
+       if (!Ps || qs.tO < 2 || Ms.wbs || Ps.getParameter(Ps.DEPTH_BITS) < 24) return !1;
+       const as = ss._renderingManager,
+         Ys = as.getRenderingGroup(-1),
+         bs = as.getRenderingGroup(0),
+         gs = Cs.e.prototype.render;
+       return Ys.render = function(ss, Ms, qs, Ps, as, Ys, vs, Fs, zs) {
+         (ss || bs._empty) && gs.call(this, ss, Ms, qs, Ps, as, Ys, vs, Fs, zs)
+       }, bs.render = function(ss, qs, as, bs) {
```

#### 119. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         FF ? iF.call(this, FF, IF, sF, uF, bF, oF, GF, kF, QF) : (cF.setAlphaMode(rF.c.ALPHA_DISABLE), iF.call(this, null, !1, !1, uF, bF, oF, GF, !1), AF._empty || (KF.depthRange(1, 1), iF.call(AF, null, IF, sF, uF, bF, oF, GF, kF, QF), KF.depthRange(0, 1)), iF.call(this, null,  … [truncated]
+         ss ? gs.call(this, ss, qs, as, bs, vs, Fs, Xs, ds, os) : (Ms.setAlphaMode(zs.b.ALPHA_DISABLE), gs.call(this, null, !1, !1, bs, vs, Fs, Xs, !1), Ys._empty || (Ps.depthRange(1, 1), gs.call(Ys, null, qs, as, bs, vs, Fs, Xs, ds, os), Ps.depthRange(0, 1)), gs.call(this, null,  … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L668-L670` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L670) · [Before (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L670)

```diff
-       return [cF, jF.h].map(((cF, IF) => {
-         const KF = new sF.e("light", uF.vY.FromArray(cF), FF);
-         return KF.diffuse = AF.Color3.FromArray([1, 1, 1]), KF.specular = AF.Color3.FromArray([1, 1, 1]), KF.intensity = jF.e[IF], KF
+       return [Ms, us.d].map(((Ms, qs) => {
+         const Ps = new as.d("light", bs.uB.FromArray(Ms), ss);
+         return Ps.diffuse = Ys.Color3.FromArray([1, 1, 1]), Ps.specular = Ys.Color3.FromArray([1, 1, 1]), Ps.intensity = us.b[qs], Ps
```

#### 121. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L673)

```diff
-     class Cc extends bF.b {
+     class KM extends vs.c {
```

#### 122. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = FF, this.particleTexture = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.mirror) && void 0 !== cF ? cF : null
+         this.heldTexture = ss, this.particleTexture = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Ms ? Ms : null
```

#### 123. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L691)

```diff
-         FF && (this.particleTexture = null, (0, oF.F)(this.heldTexture), this.heldTexture = null), super.dispose(FF, cF, IF)
+         ss && (this.particleTexture = null, (0, Fs.C)(this.heldTexture), this.heldTexture = null), super.dispose(ss, Ms, qs)
```

#### 124. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return cF && !cF.failed ? cF.OE(IF, KF) : new Cc(IF, KF, FF)
+       return Ms && !Ms.failed ? Ms.VV(qs, Ps) : new KM(qs, Ps, ss)
```

#### 125. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L705` → after: `L702-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L705) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L705)

```diff
-       let sF = null !== (KF = ac.get(FF)) && void 0 !== KF ? KF : null;
-       return !sF && FF.gY().Lz >= 2 && (sF = new TF(FF, (cF => {
-         console.error(`Particle programs failed in scene ${FF.uid}: ${cF}`)
-       })), ac.set(FF, sF)), xc(FF, sF, cF, IF)
+       let as = null !== (Ps = IM.get(ss)) && void 0 !== Ps ? Ps : null;
+       return !as && ss.hB().tO >= 2 && (as = new xs(ss, (Ms => {
+         console.error(`Particle programs failed in scene ${ss.uid}: ${Ms}`)
+       })), IM.set(ss, as)), nM(ss, as, Ms, qs)
```

#### 126. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       MAF: function(FF, cF) {
-         return new XF(FF, cF.eZ, {
+       rYs: function(ss, Ms) {
+         return new Ts(ss, Ms.pC, {
```

#### 127. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       ToF: function(FF, cF) {
+       Ozs: function(ss, Ms) {
```

#### 128. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L719-L723` → after: `L719-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L719-L723) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L719-L723)

```diff
-           const KF = new nF.c(FF.engine);
-           FF.bB = KF, KF.detachControl(), KF.autoClear = !1, mF.e.MIN_RENDERINGGROUPS = -1;
-           for (let AF = mF.e.MIN_RENDERINGGROUPS; AF <= 1; AF++) KF.setRenderingOrder(AF, hF.c.PainterSortCompare, hF.c.PainterSortCompare, hF.c.PainterSortCompare);
-           KF.setRenderingAutoClearDepthStencil(0, !1), UF.c.Enabled = !1, FF.LoF = new Mc(FF, Math.round(cF.CoF)), FF.aoF = new OF.d("camHolder", KF), FF.camera = new HF.c("camera", new uF.vY(0, 0, 0), KF), FF.camera.parent = FF.aoF, ec(FF), (0, jF.k)(FF, ((FF, cF, IF) => (0, ZF. … [truncated]
-           const sF = IF(KF, cF.PoF);
+           const Ps = new hs.e(ss.engine);
+           ss.mO = Ps, Ps.detachControl(), Ps.autoClear = !1, es.c.MIN_RENDERINGGROUPS = -1;
+           for (let Ys = es.c.MIN_RENDERINGGROUPS; Ys <= 1; Ys++) Ps.setRenderingOrder(Ys, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare);
+           Ps.setRenderingAutoClearDepthStencil(0, !1), ys.d.Enabled = !1, ss.Fzs = new cM(ss, Math.round(Ms.zzs)), ss.dzs = new Rs.d("camHolder", Ps), ss.camera = new fs.d("camera", new bs.uB(0, 0, 0), Ps), ss.camera.parent = ss.dzs, SM(ss), (0, us.f)(ss, ((ss, Ms, qs) => (0, Ns. … [truncated]
+           const as = qs(Ps, Ms.Bzs);
```

#### 129. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L725)

```diff
-             sF.some((cF => cF === FF)) || console.error(`Light "${FF.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
+             as.some((Ms => Ms === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
```

#### 130. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(FF, cF, Lc), Dc(FF.bB)
+         }(ss, Ms, HM), pM(ss.mO)
```

#### 131. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       xoF: ec,
+       Xzs: SM,
```
