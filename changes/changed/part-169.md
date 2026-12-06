# Changed — Bundle Modifications Report (Part 169 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `169 / 231` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 168](part-168.md) · [Part 170 →](part-170.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5842 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 5624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40811-L40818` → after: `L41416-L41423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41416-L41423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41416-L41423) · [Before (L40811-L40818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40811-L40818)

```diff
-     var Ps = qs(11282),
-       as = qs(11308),
-       Ys = qs(11363),
-       bs = qs(41480),
-       gs = qs(11354);
-     const vs = (0, bs.T)("pipe"),
-       Fs = (0, bs.T)("tank"),
-       zs = (0, bs.T)("port"),
+     var ks = ts(11557),
+       os = ts(11573),
+       Es = ts(11640),
+       Ps = ts(41533),
+       Os = ts(11631);
+     const zs = (0, Ps.I)("pipe"),
+       hs = (0, Ps.I)("tank"),
+       ps = (0, Ps.I)("port"),
```

#### 5625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40822` → after: `L41427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41427) · [Before (L40822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40822)

```diff
-       const Ps = new Set([Ys.e, Ys.b, Xs, ...Ms, ...qs, ...ss ? [bs.p] : []]);
+       const ks = new Set([Es.f, Es.e, xs, ...Cs, ...ts, ...ss ? [Ps.i] : []]);
```

#### 5626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40829-L40830` → after: `L41434-L41435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41434-L41435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41434-L41435) · [Before (L40829-L40830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40829-L40830)

```diff
-         water: ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bs.d]),
-         cryo: ds(!1, [bs.d], [])
+         water: Ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ps.c]),
+         cryo: Ds(!1, [Ps.c], [])
```

#### 5627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40841` → after: `L41446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41446) · [Before (L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40841)

```diff
-       is = as.g.map((ss => Os[ss])),
+       Ts = os.f.map((ss => Hs[ss])),
```

#### 5628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40844-L40846` → after: `L41449-L41451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41449-L41451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41449-L41451) · [Before (L40844-L40846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40844-L40846)

```diff
-         return bs.D.findIndex((ss => {
-           let [as, Ys, bs] = ss;
-           return as === Ms && Ys === qs && bs === Ps
+         return Ps.r.findIndex((ss => {
+           let [os, Es, Ps] = ss;
+           return os === Cs && Es === ts && Ps === ks
```

#### 5629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40852-L40853` → after: `L41457-L41458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41457-L41458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41457-L41458) · [Before (L40852-L40853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40852-L40853)

```diff
-       const qs = Ps.i[ss],
-         as = null === qs || void 0 === qs ? void 0 : qs.meta.rootName,
+       const ts = ks.g[ss],
+         os = null === ts || void 0 === ts ? void 0 : ts.meta.rootName,
```

#### 5630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40855-L40860` → after: `L41460-L41465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41460-L41465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41460-L41465) · [Before (L40855-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40855-L40860)

```diff
-       if (!as || !ds.roots.has(as)) return null;
-       if ((0, Ys.k)(as)) return (0, bs.S)(qs.name) === Ms ? vs : null;
-       if (as === bs.p) return Fs;
-       if (as === Xs) return qs.name.endsWith("|Water") ? zs : null;
-       const [Bs, Os] = gs.g[(qs.meta.rot || 1) - 1];
-       return (0, bs.T)(ds.makers.has(as) ? "maker" : "user", [-Bs, 0, -Os])
+       if (!os || !Ds.roots.has(os)) return null;
+       if ((0, Es.i)(os)) return (0, Ps.F)(ts.name) === Cs ? zs : null;
+       if (os === Ps.i) return hs;
+       if (os === xs) return ts.name.endsWith("|Water") ? ps : null;
+       const [fs, Hs] = Os.f[(ts.meta.rot || 1) - 1];
+       return (0, Ps.I)(Ds.makers.has(os) ? "maker" : "user", [-fs, 0, -Hs])
```

#### 5631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40863` → after: `L41468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41468) · [Before (L40863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40863)

```diff
-     function Gs(ss, Ms, qs, as) {
+     function Xs(ss, Cs, ts, os) {
```

#### 5632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40871` → after: `L41476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41476) · [Before (L40871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40871)

```diff
-         const is = ss(Ms + os, qs + Bs, as + Os),
+         const Ts = ss(Cs + qs, ts + fs, os + Hs),
```

#### 5633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40873` → after: `L41478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41478) · [Before (L40873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40873)

```diff
-         return null !== Gs && gs.has(null !== (Xs = null === (ds = Ps.i[is]) || void 0 === ds ? void 0 : ds.meta.rootName) && void 0 !== Xs ? Xs : "") && !(0, bs.U)(vs, Gs, Ds[zs])
+         return null !== Xs && Os.has(null !== (xs = null === (Ds = ks.g[Ts]) || void 0 === Ds ? void 0 : Ds.meta.rootName) && void 0 !== xs ? xs : "") && !(0, Ps.K)(zs, Xs, Ms[ps])
```

#### 5634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40878-L40879` → after: `L41483-L41484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41483-L41484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41483-L41484) · [Before (L40878-L40879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40878-L40879)

```diff
-       const Ms = Ps.i[ss];
-       return Ms ? (0, bs.S)(Ms.name) : null
+       const Cs = ks.g[ss];
+       return Cs ? (0, Ps.F)(Cs.name) : null
```

#### 5635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40888-L40889` → after: `L41493-L41494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41493-L41494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41493-L41494) · [Before (L40888-L40889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40888-L40889)

```diff
-             for (const qs of [!1, !0]) Us.set((0, Ys.n)(ss, Ms, qs), {
-               Eo: ss,
+             for (const ts of [!1, !0]) Ss.set((0, Es.k)(ss, Cs, ts), {
+               Jq: ss,
```

#### 5636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40898` → after: `L41503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41503) · [Before (L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40898)

```diff
-     }, ((ss, Ms) => [(0, Ys.p)(Ms), Ms])));
+     }, ((ss, Cs) => [(0, Es.n)(Cs), Cs])));
```

#### 5637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40900` → after: `L41505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41505) · [Before (L40900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40900)

```diff
-     function Es(ss, Ms, qs, as, Ys, bs) {
+     function vs(ss, Cs, ts, os, Es, Ps) {
```

#### 5638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40905` → after: `L41510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41510) · [Before (L40905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40905)

```diff
-         const Os = null !== (Fs = null === (zs = Ps.i[ss(Ms + ds, qs + os, as + Bs)]) || void 0 === zs ? void 0 : zs.name) && void 0 !== Fs ? Fs : "",
+         const Hs = null !== (hs = null === (ps = ks.g[ss(Cs + Ds, ts + qs, os + fs)]) || void 0 === ps ? void 0 : ps.name) && void 0 !== hs ? hs : "",
```

#### 5639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40907` → after: `L41512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41512) · [Before (L40907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40907)

```diff
-         return is ? is.Eo === Ys && is.full : (null !== (Xs = function(ss) {
+         return Ts ? Ts.Jq === Es && Ts.full : (null !== (xs = function(ss) {
```

#### 5640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40909-L40910` → after: `L41514-L41515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41514-L41515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41514-L41515) · [Before (L40909-L40910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40909-L40910)

```diff
-           return null !== (Ms = Ws.get(ss)) && void 0 !== Ms ? Ms : null
-         }(Os)) && void 0 !== Xs ? Xs : 0) > 0
+           return null !== (Cs = ns.get(ss)) && void 0 !== Cs ? Cs : null
+         }(Hs)) && void 0 !== xs ? xs : 0) > 0
```

#### 5641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40922` → after: `L41527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41527) · [Before (L40922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40922)

```diff
-         return Bs.has(null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : "")
+         return fs.has(null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.meta.rootName) && void 0 !== Cs ? Cs : "")
```

#### 5642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40926` → after: `L41531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41531) · [Before (L40926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40926)

```diff
-         return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootName) === Ys.b ? Ys.e : null
+         return (null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta.rootName) === Es.e ? Es.f : null
```

#### 5643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40928` → after: `L41533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41533) · [Before (L40928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40928)

```diff
-       shape(ss, Ms, qs, as, gs, Fs) {
+       shape(ss, Cs, ts, os, Os, hs) {
```

#### 5644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40930-L40933` → after: `L41535-L41538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41535-L41538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41535-L41538) · [Before (L40930-L40933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40930-L40933)

```diff
-         const os = null !== (zs = null === (Xs = Ps.i[gs]) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== zs ? zs : "",
-           Bs = Fs || os !== Ys.e ? null !== (ds = (0, bs.S)(os)) && void 0 !== ds ? ds : "water" : function(ss, Ms, qs, Ps) {
-             return is.some(((as, Ys) => {
-               let [gs, Fs, zs] = as;
+         const qs = null !== (ps = null === (xs = ks.g[Os]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ps ? ps : "",
+           fs = hs || qs !== Es.f ? null !== (Ds = (0, Ps.F)(qs)) && void 0 !== Ds ? Ds : "water" : function(ss, Cs, ts, ks) {
+             return Ts.some(((os, Es) => {
+               let [Os, hs, ps] = os;
```

#### 5645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40935` → after: `L41540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41540) · [Before (L40935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40935)

```diff
-               return null !== Xs && "port" !== Xs.kind && (0, bs.U)(vs, Xs, Ds[Ys])
+               return null !== xs && "port" !== xs.kind && (0, Ps.K)(zs, xs, Ms[Es])
```

#### 5646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40937` → after: `L41542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41542) · [Before (L40937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40937)

```diff
-           }(ss, Ms, qs, as),
+           }(ss, Cs, ts, os),
```

#### 5647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40939` → after: `L41544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41544) · [Before (L40939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40939)

```diff
-             let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+             let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
```

#### 5648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40943-L40944` → after: `L41548-L41549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41548-L41549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41548-L41549) · [Before (L40943-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40943-L40944)

```diff
-               const os = ts(ss(Ms + zs, qs + Xs, Ps + ds), as);
-               os && (0, bs.U)(vs, os, Ds[Fs]) && (Ys |= 1 << Fs)
+               const qs = ws(ss(Cs + ps, ts + xs, ks + Ds), os);
+               qs && (0, Ps.K)(zs, qs, Ms[hs]) && (Es |= 1 << hs)
```

#### 5649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40946` → after: `L41551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41551) · [Before (L40946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40946)

```diff
-           }(ss, Ms, qs, as, Bs),
+           }(ss, Cs, ts, os, fs),
```

#### 5650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40950-L40951` → after: `L41555-L41556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41555-L41556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41555-L41556) · [Before (L40950-L40951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40950-L40951)

```diff
-           }(os) : Es(ss, Ms, qs, as, Bs, Os);
-         return (0, Ps.m)((0, Ys.n)(Bs, Os, Gs))
+           }(qs) : vs(ss, Cs, ts, os, fs, Hs);
+         return (0, ks.k)((0, Es.k)(fs, Hs, Xs))
```

#### 5651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40955` → after: `L41560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41560) · [Before (L40955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40955)

```diff
-   41497: (ss, Ms, qs) => {
+   41548: (ss, Cs, ts) => {
```

#### 5652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40957-L40958` → after: `L41562-L41563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41562-L41563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41562-L41563) · [Before (L40957-L40958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40957-L40958)

```diff
-       e: () => gs,
-       h: () => vs
+       c: () => Os,
+       g: () => zs
```

#### 5653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40960-L40962` → after: `L41565-L41567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41565-L41567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41565-L41567) · [Before (L40960-L40962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40960-L40962)

```diff
-     var Ps = qs(462),
-       as = qs.n(Ps),
-       Ys = qs(41503),
+     var ks = ts(416),
+       os = ts.n(ks),
+       Es = ts(41552),
```

#### 5654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40973-L40974` → after: `L41578-L41579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41578-L41579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41578-L41579) · [Before (L40973-L40974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40973-L40974)

```diff
-         WE: function(ss, Ms) {},
-         Gy: null,
+         YF: function(ss, Cs) {},
+         bJ: null,
```

#### 5655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40977` → after: `L41582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41582) · [Before (L40977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40977)

```diff
-             const Ms = ss.pE.cV("collideEntitiesProjectile");
+             const Cs = ss.jF.iN("collideEntitiesProjectile");
```

#### 5656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40989-L40992` → after: `L41594-L41597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41594-L41597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41594-L41597) · [Before (L40989-L40992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40989-L40992)

```diff
-         Ys = ss.pE.j_(Ms),
-         bs = ss.pE.Iss(Ms),
-         gs = [Ys.Od.base[0] + bs.width / 2, Ys.Od.base[1] + bs.height / 2, Ys.Od.base[2] + bs.width / 2];
-       as().add(gs, gs, null !== (qs = bs.Cd) && void 0 !== qs ? qs : ss.Cd), Xs(ss, ss.pE.getState(Ms, "collideEntitiesProjectile"), Ps, gs)
+         Es = ss.jF.i4(Cs),
+         Ps = ss.jF.Jss(Cs),
+         Os = [Es.rD.base[0] + Ps.width / 2, Es.rD.base[1] + Ps.height / 2, Es.rD.base[2] + Ps.width / 2];
+       os().add(Os, Os, null !== (ts = Ps.Hq) && void 0 !== ts ? ts : ss.Hq), xs(ss, ss.jF.getState(Cs, "collideEntitiesProjectile"), ks, Os)
```

#### 5657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40994` → after: `L41599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41599) · [Before (L40994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40994)

```diff
-     const Fs = as().create(),
+     const hs = os().create(),
```

#### 5658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40998-L41001` → after: `L41603-L41606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41603-L41606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41603-L41606) · [Before (L40998-L41001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L40998-L41001)

```diff
-       let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.pE.wG(Ms.KV);
-       if (null === Ms._lastPos) return void(Ms._lastPos = as().clone(Ps));
-       as().sub(Fs, Ps, Ms._lastPos);
-       const Ys = as().length(Fs);
+       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.jF.cV(Cs.mN);
+       if (null === Cs._lastPos) return void(Cs._lastPos = os().clone(ks));
+       os().sub(hs, ks, Cs._lastPos);
+       const Es = os().length(hs);
```

#### 5659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41003-L41008` → after: `L41608-L41613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41608-L41613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41608-L41613) · [Before (L41003-L41008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41003-L41008)

```diff
-       for (let as = 0; as < zs.length; as++) {
-         const Ps = qs[as];
-         if (!ss.pE.Pas(Ps.KV, "collideEntities")) continue;
-         if (!Ps.Qbs) continue;
-         const Xs = bs().distance(Ms._lastPos, Fs, zs[as]);
-         if (gs = Ms._lastPos, vs = zs[as], (gs[0] >= vs[0][0] && gs[0] <= vs[1][0] && gs[1] >= vs[0][1] && gs[1] <= vs[1][1] && gs[2] >= vs[0][2] && gs[2] <= vs[1][2] || Math.abs(Xs) <= Ys) && (Ms.callback(Ps.KV), !ss.pE.Pas(Ms.KV, "collideEntitiesProjectile"))) break
+       for (let os = 0; os < ps.length; os++) {
+         const ks = ts[os];
+         if (!ss.jF.Vos(ks.mN, "collideEntities")) continue;
+         if (!ks.UPs) continue;
+         const xs = Ps().distance(Cs._lastPos, hs, ps[os]);
+         if (Os = Cs._lastPos, zs = ps[os], (Os[0] >= zs[0][0] && Os[0] <= zs[1][0] && Os[1] >= zs[0][1] && Os[1] <= zs[1][1] && Os[2] >= zs[0][2] && Os[2] <= zs[1][2] || Math.abs(xs) <= Es) && (Cs.callback(ks.mN), !ss.jF.Vos(Cs.mN, "collideEntitiesProjectile"))) break
```

#### 5660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41011` → after: `L41616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41616) · [Before (L41011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41011)

```diff
-       as().copy(Ms._lastPos, Ps)
+       os().copy(Cs._lastPos, ks)
```

#### 5661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41015` → after: `L41620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41620) · [Before (L41015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41015)

```diff
-       const Ms = ss.pE.cV("collideEntities");
+       const Cs = ss.jF.iN("collideEntities");
```

#### 5662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41018-L41020` → after: `L41623-L41625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41623-L41625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41623-L41625) · [Before (L41018-L41020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41018-L41020)

```diff
-         const bs = ss.pE.Iss(Ms[Ys].KV),
-           gs = Ms[Ys].Zbs / 2,
-           vs = Ms[Ys].Ubs / 2;
+         const Ps = ss.jF.Jss(Cs[Es].mN),
+           Os = Cs[Es].LPs / 2,
+           zs = Cs[Es].gPs / 2;
```

#### 5663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41022-L41024` → after: `L41627-L41629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41627-L41629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41627-L41629) · [Before (L41022-L41024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41022-L41024)

```diff
-           [bs.Mbs[0] - gs, bs.Mbs[1] - vs, bs.Mbs[2] - gs],
-           [bs.Mbs[3] + gs, bs.Mbs[4] + vs, bs.Mbs[5] + gs]
-         ], as().add(zs[Ys][0], zs[Ys][0], null !== (qs = bs.Cd) && void 0 !== qs ? qs : ss.Cd), as().add(zs[Ys][1], zs[Ys][1], null !== (Ps = bs.Cd) && void 0 !== Ps ? Ps : ss.Cd)
+           [Ps.MPs[0] - Os, Ps.MPs[1] - zs, Ps.MPs[2] - Os],
+           [Ps.MPs[3] + Os, Ps.MPs[4] + zs, Ps.MPs[5] + Os]
+         ], os().add(ps[Es][0], ps[Es][0], null !== (ts = Ps.Hq) && void 0 !== ts ? ts : ss.Hq), os().add(ps[Es][1], ps[Es][1], null !== (ks = Ps.Hq) && void 0 !== ks ? ks : ss.Hq)
```

#### 5664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41029` → after: `L41634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41634) · [Before (L41029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41029)

```diff
-   40728: (ss, Ms, qs) => {
+   40757: (ss, Cs, ts) => {
```

#### 5665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41031` → after: `L41636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41636) · [Before (L41031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41031)

```diff
-       e: () => Fs,
+       d: () => hs,
```

#### 5666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41034-L41036` → after: `L41639-L41641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41639-L41641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41639-L41641) · [Before (L41034-L41036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41034-L41036)

```diff
-     var Ps = qs(40707),
-       as = qs(8162),
-       Ys = qs(8157);
+     var ks = ts(40742),
+       os = ts(8381),
+       Es = ts(8374);
```

#### 5667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41039-L41040` → after: `L41644-L41645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41644-L41645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41644-L41645) · [Before (L41039-L41040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41039-L41040)

```diff
-         this.KV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
-           type: as.q.DEFAULT,
+         this.mN = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: os.q.DEFAULT,
```

#### 5668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41046` → after: `L41651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41651) · [Before (L41046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41046)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = as.m.NORMAL, this.movementTypeLastTick = as.m.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = os.n.NORMAL, this.movementTypeLastTick = os.n.NORMAL, this. … [truncated]
```

#### 5669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41055` → after: `L41660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41660) · [Before (L41055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41055)

```diff
-         return this.Wd.pE.j_(this.KV).atRestY() < 0
+         return this.mD.jF.i4(this.mN).atRestY() < 0
```

#### 5670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41061` → after: `L41666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41666) · [Before (L41061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41061)

```diff
-         return (0, Ps.c)(this.Wd, this.KV, !1)
+         return (0, ks.f)(this.mD, this.mN, !1)
```

#### 5671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41064` → after: `L41669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41669) · [Before (L41064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41064)

```diff
-         return ss === as.m.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
+         return ss === os.n.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 5672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41067` → after: `L41672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41672) · [Before (L41067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41067)

```diff
-         ss === as.m.GLIDING ? this.hitWhilstGliding = Ms : this.hitWhilstFloating = Ms
+         ss === os.n.GLIDING ? this.hitWhilstGliding = Cs : this.hitWhilstFloating = Cs
```

#### 5673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41073` → after: `L41678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41678) · [Before (L41073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41073)

```diff
-       const Ms = ss.pE.Zas(ss.iN);
+       const Cs = ss.jF.Qos(ss.RY);
```

#### 5674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41082-L41083` → after: `L41687-L41688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41687-L41688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41687-L41688) · [Before (L41082-L41083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41082-L41083)

```diff
-         WE: (Ms, qs) => {
-           qs.Wd = ss, gs = qs.isInCobweb, vs = qs.isInFluid
+         YF: (Cs, ts) => {
+           ts.mD = ss, Os = ts.isInCobweb, zs = ts.isInFluid
```

#### 5675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41085` → after: `L41690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41690) · [Before (L41085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41085)

```diff
-         Gy: null,
+         bJ: null,
```

#### 5676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41090` → after: `L41695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41695) · [Before (L41090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41090)

```diff
-   40175: (ss, Ms, qs) => {
+   40259: (ss, Cs, ts) => {
```

#### 5677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41092` → after: `L41697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41697) · [Before (L41092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41092)

```diff
-       b: () => Ps
+       d: () => ks
```

#### 5678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41126` → after: `L41731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41731) · [Before (L41126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41126)

```diff
-   40845: (ss, Ms, qs) => {
+   40885: (ss, Cs, ts) => {
```

#### 5679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41128-L41129` → after: `L41733-L41735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41733-L41735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41733-L41735) · [Before (L41128-L41129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41128-L41129)

```diff
-       c: () => is,
-       f: () => bs,
+       A: () => fs,
+       b: () => Ts,
+       d: () => Ps,
```

#### 5680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41131-L41134` → after: `L41737-L41738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41737-L41738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41737-L41738) · [Before (L41131-L41134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41131-L41134)

```diff
-       j: () => Xs,
-       l: () => zs,
-       p: () => vs,
-       q: () => ds,
+       k: () => xs,
+       o: () => ps,
```

#### 5681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41136` → after: `L41740-L41741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41740-L41741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41740-L41741) · [Before (L41136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41136)

```diff
-       t: () => Bs
+       v: () => Ds,
+       x: () => Hs
```

#### 5682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41138-L41140` → after: `L41743-L41745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41743-L41745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41743-L41745) · [Before (L41138-L41140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41138-L41140)

```diff
-     var Ps = qs(902),
-       as = qs(11282),
-       Ys = qs(40851);
+     var ks = ts(831),
+       os = ts(11557),
+       Es = ts(40887);
```

#### 5683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41143` → after: `L41748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41748) · [Before (L41143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41143)

```diff
-       return null !== Ms && void 0 !== Ms ? Ms : ss ? 0 : Ps.f.ezBridgeGrowMs
+       return null !== Cs && void 0 !== Cs ? Cs : ss ? 0 : ks.f.ezBridgeGrowMs
```

#### 5684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41152` → after: `L41757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41757) · [Before (L41152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41152)

```diff
-     function vs(ss, Ms, qs, Ps, as) {
+     function zs(ss, Cs, ts, ks, os) {
```

#### 5685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41154` → after: `L41759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41759) · [Before (L41154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41154)

```diff
-         if (as) {
+         if (os) {
```

#### 5686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41157` → after: `L41762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41762) · [Before (L41157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41157)

```diff
-           if (Ys * (as[0] - ss) + vs * (as[2] - qs) <= 0) continue
+           if (Es * (os[0] - ss) + zs * (os[2] - ts) <= 0) continue
```

#### 5687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41168` → after: `L41773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41773) · [Before (L41168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41168)

```diff
-       const Ms = as.i[ss];
+       const Cs = os.g[ss];
```

#### 5688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41175-L41176` → after: `L41780-L41781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41780-L41781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41780-L41781) · [Before (L41175-L41176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41175-L41176)

```diff
-       const as = Math.min(1, Math.max(0, (qs - ss) / Ps));
-       return Fs + (zs - Fs) * as
+       const os = Math.min(1, Math.max(0, (ts - ss) / ks));
+       return hs + (ps - hs) * os
```

#### 5689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41181` → after: `L41786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41786) · [Before (L41181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41181)

```diff
-       return os(Ms.startedAtMs, Ms.endsAtMs, qs) >= Ps ? Ms : ss
+       return qs(Cs.startedAtMs, Cs.endsAtMs, ts) >= ks ? Cs : ss
```

#### 5690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41186-L41189` → after: `L41791-L41794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41791-L41794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41791-L41794) · [Before (L41186-L41189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41186-L41189)

```diff
-       for (let as = 0; as < 3; as++) {
-         if (0 === Ms[as]) continue;
-         const Ys = Ms[as] > 0 ? qs[as] + 1 : qs[as];
-         Ps = Math.min(Ps, (Ys - ss[as]) / Ms[as])
+       for (let os = 0; os < 3; os++) {
+         if (0 === Cs[os]) continue;
+         const Es = Cs[os] > 0 ? ts[os] + 1 : ts[os];
+         ks = Math.min(ks, (Es - ss[os]) / Cs[os])
```

#### 5691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41195` → after: `L41800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41800) · [Before (L41195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41195)

```diff
-   40823: (ss, Ms, qs) => {
+   40858: (ss, Cs, ts) => {
```

#### 5692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41201-L41202` → after: `L41804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41804) · [Before (L41201-L41202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41201-L41202)

```diff
-       j: () => Xs,
-       l: () => gs,
+       k: () => Xs,
```

#### 5693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41205` → after: `L41807-L41810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41807-L41810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41807-L41810) · [Before (L41205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41205)

```diff
-       t: () => ds
+       v: () => Os,
+       w: () => Ms,
+       y: () => zs,
+       z: () => Ds
```

#### 5694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41207-L41208` → after: `L41812-L41813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41812-L41813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41812-L41813) · [Before (L41207-L41208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41207-L41208)

```diff
-     var Ps = qs(11377),
-       as = qs(11282);
+     var ks = ts(11656),
+       os = ts(11557);
```

#### 5695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41210` → after: `L41815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41815) · [Before (L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41210)

```diff
-         const Ms = (0, Ps.h)(ss.source, ss.reach).map((ss => as.i[ss].id)),
+         const Cs = (0, ks.h)(ss.source, ss.reach).map((ss => os.g[ss].id)),
```

#### 5696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41218-L41219` → after: `L41823-L41824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41823-L41824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41823-L41824) · [Before (L41218-L41219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41218-L41219)

```diff
-           sourceId: as.i[ss.source].id,
-           fallingId: as.i[(0, Ps.e)(ss.source)].id,
+           sourceId: os.g[ss.source].id,
+           fallingId: os.g[(0, ks.g)(ss.source)].id,
```

#### 5697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41222` → after: `L41827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41827) · [Before (L41222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41222)

```diff
-           stillId: as.i[ss.still].id
+           stillId: os.g[ss.still].id
```

#### 5698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41256` → after: `L41861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41861) · [Before (L41256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41256)

```diff
-       return null !== (Ms = null === (qs = vs(ss)) || void 0 === qs ? void 0 : qs.kind.family) && void 0 !== Ms ? Ms : ds(ss)
+       return null !== (Cs = null === (ts = zs(ss)) || void 0 === ts ? void 0 : ts.kind.family) && void 0 !== Cs ? Cs : Ds(ss)
```

#### 5699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41261` → after: `L41866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41866) · [Before (L41261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41261)

```diff
-       return null === ss ? null : null !== (Ms = zs.get(ss)) && void 0 !== Ms ? Ms : null
+       return null === ss ? null : null !== (Cs = ps.get(ss)) && void 0 !== Cs ? Cs : null
```

#### 5700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41263` → after: `L41868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41868) · [Before (L41263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41263)

```diff
-     as.i.Obsidian.id, as.i["Messy Stone"].id;
+     os.g.Obsidian.id, os.g["Messy Stone"].id;
```

#### 5701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41280-L41282` → after: `L41885-L41887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41885-L41887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41885-L41887) · [Before (L41280-L41282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41280-L41282)

```diff
-         const as = ("water" === Ps.family ? 1 : 2) << 4;
-         for (const qs of [Ps.stillId, Ps.sourceId]) qs < ss && (Ms[qs] = as);
-         for (const Ys of [Ps.fallingId, ...Ps.flowingIds]) Ys < ss && (Ms[Ys] = as | Bs | ("flowing" !== (qs = bs.get(Ys)).state ? 0 : 2 + Math.round(12 * qs.distance / qs.kind.reach)))
+         const os = ("water" === ks.family ? 1 : 2) << 4;
+         for (const ts of [ks.stillId, ks.sourceId]) ts < ss && (Cs[ts] = os);
+         for (const Es of [ks.fallingId, ...ks.flowingIds]) Es < ss && (Cs[Es] = os | fs | ("flowing" !== (ts = Ps.get(Es)).state ? 0 : 2 + Math.round(12 * ts.distance / ts.kind.reach)))
```

#### 5702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41293` → after: `L41898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41898) · [Before (L41293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41293)

```diff
-   40772: (ss, Ms, qs) => {
+   40808: (ss, Cs, ts) => {
```

#### 5703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41298-L41301` → after: `L41903-L41904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41903-L41904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41903-L41904) · [Before (L41298-L41301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41298-L41301)

```diff
-       A: () => vs,
-       E: () => Gs,
-       F: () => Ds,
-       b: () => ts,
+       B: () => Xs,
+       D: () => Ms,
```

#### 5704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41303` → after: `L41906-L41907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41906-L41907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41906-L41907) · [Before (L41303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41303)

```diff
-       f: () => Ss,
+       e: () => as,
+       g: () => Vs,
```

#### 5705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41305` → after: `L41909-L41910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41909-L41910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41909-L41910) · [Before (L41305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41305)

```diff
-       l: () => ks,
+       m: () => cs,
+       o: () => Os,
```

#### 5706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41307-L41308` → after: `L41912-L41913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41912-L41913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41912-L41913) · [Before (L41307-L41308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41307-L41308)

```diff
-       s: () => bs,
-       u: () => Ys,
+       t: () => Es,
+       v: () => Fs,
```

#### 5707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41310` → after: `L41915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41915) · [Before (L41310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41310)

```diff
-       x: () => ps
+       z: () => zs
```

#### 5708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41312` → after: `L41917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41917) · [Before (L41312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41312)

```diff
-     const as = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+     const os = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
```

#### 5709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41316-L41317` → after: `L41921-L41922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41921-L41922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41921-L41922) · [Before (L41316-L41317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41316-L41317)

```diff
-           for (let Ms = 0; Ms < as.length; Ms++)
-             if (ss === as[Ms]) return !0;
+           for (let Cs = 0; Cs < os.length; Cs++)
+             if (ss === os[Cs]) return !0;
```

#### 5710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41334` → after: `L41939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41939) · [Before (L41334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41334)

```diff
-       return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Ms)}~${ss}`
+       return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Cs)}~${ss}`
```

#### 5711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41365-L41367` → after: `L41970-L41972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41970-L41972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L41970-L41972) · [Before (L41365-L41367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41365-L41367)

```diff
-           as = os(ss, Ps, Ms);
-         if (as > qs) break;
-         qs -= as, Ps += Ms
+           os = qs(ss, ks, Cs);
+         if (os > ts) break;
+         ts -= os, ks += Cs
```

#### 5712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41398` → after: `L42003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42003) · [Before (L41398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41398)

```diff
-       let as = 2;
+       let os = 2;
```

#### 5713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41401` → after: `L42006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42006) · [Before (L41401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41401)

```diff
-         as += os(ss, Fs, Ms), Fs += Ms
+         os += qs(ss, hs, Cs), hs += Cs
```

#### 5714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41403` → after: `L42008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42008) · [Before (L41403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41403)

```diff
-       if (as <= Ms) return `t ${ss}`;
+       if (os <= Cs) return `t ${ss}`;
```

#### 5715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41436` → after: `L42041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42041) · [Before (L41436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41436)

```diff
-     function Hs(ss, Ms) {
+     function as(ss, Cs) {
```

#### 5716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41455` → after: `L42060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42060) · [Before (L41455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41455)

```diff
-   41228: (ss, Ms, qs) => {
+   41275: (ss, Cs, ts) => {
```

#### 5717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41458-L41459` → after: `L42063-L42064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42063-L42064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42063-L42064) · [Before (L41458-L41459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41458-L41459)

```diff
-       i: () => gs,
-       j: () => Fs
+       g: () => Os,
+       k: () => hs
```

#### 5718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41461-L41463` → after: `L42066-L42068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42066-L42068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42066-L42068) · [Before (L41461-L41463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41461-L41463)

```diff
-     var Ps = qs(8162),
-       as = qs(450),
-       Ys = qs(766);
+     var ks = ts(8381),
+       os = ts(404),
+       Es = ts(707);
```

#### 5719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41479` → after: `L42084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42084) · [Before (L41479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41479)

```diff
-         const as = ss.getItemAtIdx(Ps);
+         const os = ss.getItemAtIdx(ks);
```

#### 5720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41481` → after: `L42086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42086) · [Before (L41481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41481)

```diff
-         if (bs(as)) Ms += null !== (qs = as.amount) && void 0 !== qs ? qs : 1
+         if (Ps(os)) Cs += null !== (ts = os.amount) && void 0 !== ts ? ts : 1
```

#### 5721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41487-L41489` → after: `L42092-L42094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42092-L42094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42092-L42094) · [Before (L41487-L41489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41487-L41489)

```diff
-       if (qs !== Ps.m.GLIDING && Ys !== Ps.m.GLIDING) return;
-       const bs = ss.pE.Zas(Ms);
-       if (bs.gliderFuelCooldownEnd = 0, qs === Ps.m.GLIDING) {
+       if (ts !== ks.n.GLIDING && Es !== ks.n.GLIDING) return;
+       const Ps = ss.jF.Qos(Cs);
+       if (Ps.gliderFuelCooldownEnd = 0, ts === ks.n.GLIDING) {
```

#### 5722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41491-L41492` → after: `L42096-L42097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42096-L42097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42096-L42097) · [Before (L41491-L41492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41491-L41492)

```diff
-         const qs = null === (vs = ss.pE.ras(Ms)) || void 0 === vs ? void 0 : vs.inventory;
-         qs && null !== gs(qs) && ss.bloxd.startGliderFuelCooldown(Ms, bs, as.g.getFirecrackerCooldownMultiplier(qs.getItemAtSelectedSlot()))
+         const ts = null === (zs = ss.jF.fEs(Cs)) || void 0 === zs ? void 0 : zs.inventory;
+         ts && null !== Os(ts) && ss.bloxd.startGliderFuelCooldown(Cs, Ps, os.f.getFirecrackerCooldownMultiplier(ts.getItemAtSelectedSlot()))
```

#### 5723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41496` → after: `L42101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42101) · [Before (L41496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41496)

```diff
-   39781: (ss, Ms, qs) => {
+   39901: (ss, Cs, ts) => {
```

#### 5724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41498-L41499` → after: `L42103-L42104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42103-L42104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42103-L42104) · [Before (L41498-L41499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41498-L41499)

```diff
-       var qs, Ps, as, Ys, bs, gs, vs, Fs;
-       return ss.name === Ms.name && ((null === (qs = ss.attributes) || void 0 === qs || null === (Ps = qs.customAttributes) || void 0 === Ps ? void 0 : Ps.stackKey) === (null === (as = Ms.attributes) || void 0 === as || null === (Ys = as.customAttributes) || void 0 === Ys ? void  … [truncated]
+       var ts, ks, os, Es, Ps, Os, zs, hs;
+       return ss.name === Cs.name && ((null === (ts = ss.attributes) || void 0 === ts || null === (ks = ts.customAttributes) || void 0 === ks ? void 0 : ks.stackKey) === (null === (os = Cs.attributes) || void 0 === os || null === (Es = os.customAttributes) || void 0 === Es ? void  … [truncated]
```

#### 5725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41502` → after: `L42107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42107) · [Before (L41502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41502)

```diff
-       c: () => Ps
+       e: () => ks
```

#### 5726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41505` → after: `L42110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42110) · [Before (L41505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41505)

```diff
-   41039: (ss, Ms, qs) => {
+   41082: (ss, Cs, ts) => {
```

#### 5727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41507-L41511` → after: `L42112-L42115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42112-L42115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42112-L42115) · [Before (L41507-L41511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41507-L41511)

```diff
-       b: () => Ys,
-       e: () => vs,
-       g: () => bs,
-       k: () => Fs,
-       l: () => Xs,
+       c: () => Es,
+       f: () => zs,
+       h: () => Ps,
+       j: () => hs,
```

#### 5728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41513` → after: `L42117-L42118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42117-L42118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42117-L42118) · [Before (L41513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41513)

```diff
-       p: () => as
+       q: () => ps,
+       t: () => os
```

#### 5729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41515` → after: `L42120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42120) · [Before (L41515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41515)

```diff
-     var Ps = qs(3388);
+     var ks = ts(3416);
```

#### 5730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41517-L41518` → after: `L42122-L42123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42122-L42123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42122-L42123) · [Before (L41517-L41518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41517-L41518)

```diff
-     function as(ss) {
-       const Ms = new Ps.k(`blockBreakDrop|${ss}`);
+     function os(ss) {
+       const Cs = new ks.g(`blockBreakDrop|${ss}`);
```

#### 5731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41523` → after: `L42128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42128) · [Before (L41523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41523)

```diff
-       ss.gravityMultiplier = 2, ss.friction = 4, ss.Wb = .02, ss.fd = 0, ss.fluidDrag = .2
+       ss.gravityMultiplier = 2, ss.friction = 4, ss.YP = .02, ss.Dq = 0, ss.fluidDrag = .2
```

#### 5732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41548` → after: `L42153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42153) · [Before (L41548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41548)

```diff
-   41220: (ss, Ms, qs) => {
+   41273: (ss, Cs, ts) => {
```

#### 5733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41550-L41551` → after: `L42155-L42156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42155-L42156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42155-L42156) · [Before (L41550-L41551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41550-L41551)

```diff
-       b: () => Ps,
-       f: () => Ys
+       d: () => ks,
+       h: () => Es
```

#### 5734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41554` → after: `L42159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42159) · [Before (L41554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41554)

```diff
-       as = [{
+       os = [{
```

#### 5735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41575` → after: `L42180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42180) · [Before (L41575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41575)

```diff
-       return as.find((Ms => Ms.exactMatch ? ss === Ms.name : ss.includes(Ms.name)))
+       return os.find((Cs => Cs.exactMatch ? ss === Cs.name : ss.includes(Cs.name)))
```

#### 5736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41578` → after: `L42183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42183) · [Before (L41578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41578)

```diff
-   39919: (ss, Ms, qs) => {
+   40022: (ss, Cs, ts) => {
```

#### 5737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41583` → after: `L42188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42188) · [Before (L41583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41583)

```diff
-     function as(ss) {
+     function os(ss) {
```

#### 5738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41592` → after: `L42197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42197) · [Before (L41592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41592)

```diff
-       return Ps(ss) || as(ss) || Ys(ss)
+       return ks(ss) || os(ss) || Es(ss)
```

#### 5739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41597-L41598` → after: `L42201-L42203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42201-L42203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42201-L42203) · [Before (L41597-L41598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41597-L41598)

```diff
-       g: () => Ys,
-       k: () => as
+       i: () => ks,
+       k: () => Es,
+       n: () => os
```

#### 5740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41601` → after: `L42206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42206) · [Before (L41601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41601)

```diff
-   39914: (ss, Ms, qs) => {
+   40020: (ss, Cs, ts) => {
```

#### 5741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41603` → after: `L42208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42208) · [Before (L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41603)

```diff
-       e: () => Fs
+       d: () => hs
```

#### 5742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41605-L41606` → after: `L42210-L42211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42210-L42211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42210-L42211) · [Before (L41605-L41606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41605-L41606)

```diff
-     var Ps = qs(39919),
-       as = qs(11282);
+     var ks = ts(40022),
+       os = ts(11557);
```

#### 5743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41611` → after: `L42216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42216) · [Before (L41611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41611)

```diff
-     for (const zs of Object.keys(as.q))(0, Ps.e)(zs) ? Ys.push(zs) : (0, Ps.k)(zs) && bs.push(zs), (0, Ps.g)(zs) && gs.push(zs), (zs.includes(" Bed Head") || zs.includes(" Strongbed Head")) && vs.push(zs);
+     for (const ps of Object.keys(os.l))(0, ks.i)(ps) ? Es.push(ps) : (0, ks.n)(ps) && Ps.push(ps), (0, ks.k)(ps) && Os.push(ps), (ps.includes(" Bed Head") || ps.includes(" Strongbed Head")) && zs.push(ps);
```

#### 5744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41621` → after: `L42226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42226) · [Before (L41621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41621)

```diff
-   41523: (ss, Ms, qs) => {
+   41585: (ss, Cs, ts) => {
```

#### 5745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41623-L41624` → after: `L42228-L42229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42228-L42229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42228-L42229) · [Before (L41623-L41624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41623-L41624)

```diff
-       c: () => Ys,
-       f: () => zs
+       e: () => Es,
+       i: () => ps
```

#### 5746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41626-L41627` → after: `L42231-L42232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42231-L42232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42231-L42232) · [Before (L41626-L41627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41626-L41627)

```diff
-     var Ps = qs(41520),
-       as = qs(41531);
+     var ks = ts(41576),
+       os = ts(41594);
```

#### 5747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41636` → after: `L42241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42241) · [Before (L41636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41636)

```diff
-       const zs = (0, Ps.g)(Ms),
+       const ps = (0, ks.f)(Cs),
```

#### 5748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41641-L41644` → after: `L42246-L42249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42246-L42249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42246-L42249) · [Before (L41641-L41644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41641-L41644)

```diff
-         Os = Math.min(Math.max(Xs * ss, bs), as.e),
-         is = Math.min(Math.max(ds * ss, gs), as.d),
-         Ds = Math.max(os * Math.min(ss, as.e / Xs), vs),
-         ts = Math.max(Bs * Math.min(ss, as.d / ds), Fs);
+         Hs = Math.min(Math.max(xs * ss, Ps), os.f),
+         Ts = Math.min(Math.max(Ds * ss, Os), os.c),
+         Ms = Math.max(qs * Math.min(ss, os.f / xs), zs),
+         ws = Math.max(fs * Math.min(ss, os.c / Ds), hs);
```

#### 5749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41650` → after: `L42255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42255) · [Before (L41650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41650)

```diff
-         shadowSize: Ys * ss * (null !== (qs = zs.modelScale) && void 0 !== qs ? qs : 1)
+         shadowSize: Es * ss * (null !== (ts = ps.modelScale) && void 0 !== ts ? ts : 1)
```

#### 5750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41654` → after: `L42259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42259) · [Before (L41654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41654)

```diff
-   40776: (ss, Ms, qs) => {
+   40812: (ss, Cs, ts) => {
```

#### 5751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41656-L41658` → after: `L42261-L42263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42261-L42263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42261-L42263) · [Before (L41656-L41658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41656-L41658)

```diff
-       d: () => bs,
-       g: () => Fs,
-       h: () => gs
+       e: () => Ps,
+       f: () => hs,
+       i: () => Os
```

#### 5752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41660-L41662` → after: `L42265-L42267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42265-L42267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42265-L42267) · [Before (L41660-L41662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41660-L41662)

```diff
-     var Ps = qs(40781),
-       as = qs(4550),
-       Ys = qs.n(as);
+     var ks = ts(40815),
+       os = ts(4627),
+       Es = ts.n(os);
```

#### 5753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41665` → after: `L42270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42270) · [Before (L41665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41665)

```diff
-       return `${ss}|${Ms}|${qs}`
+       return `${ss}|${Cs}|${ts}`
```

#### 5754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41672` → after: `L42277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42277) · [Before (L41672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41672)

```diff
-     const vs = qs(902).f.bX;
+     const zs = ts(831).f.Zx;
```

#### 5755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41680` → after: `L42285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42285) · [Before (L41680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41680)

```diff
-   40724: (ss, Ms, qs) => {
+   40754: (ss, Cs, ts) => {
```

#### 5756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41684-L41685` → after: `L42289-L42290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42289-L42290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42289-L42290) · [Before (L41684-L41685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41684-L41685)

```diff
-     var Ps = qs(11282),
-       as = qs(450);
+     var ks = ts(11557),
+       os = ts(404);
```

#### 5757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41760-L41763` → after: `L42365-L42368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42365-L42368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42365-L42368) · [Before (L41760-L41763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41760-L41763)

```diff
-       bs = (0, as.eb)(Ps.q, (ss => {
-         var Ms, qs, as, bs, gs;
-         const vs = (0, Ps.g)(ss);
-         return null !== (Ms = null !== (qs = null === (as = Ys[vs]) || void 0 === as ? void 0 : as.upForceScalar) && void 0 !== qs ? qs : null === (bs = Ps.q[ss]) || void 0 === bs || null === (gs = bs.climbableInside) || void 0 === gs ? void 0 : gs.upForceScalar) && void 0 !== Ms … [truncated]
+       Ps = (0, os.ib)(ks.l, (ss => {
+         var Cs, ts, os, Ps, Os;
+         const zs = (0, ks.e)(ss);
+         return null !== (Cs = null !== (ts = null === (os = Es[zs]) || void 0 === os ? void 0 : os.upForceScalar) && void 0 !== ts ? ts : null === (Ps = ks.l[ss]) || void 0 === Ps || null === (Os = Ps.climbableInside) || void 0 === Os ? void 0 : Os.upForceScalar) && void 0 !== Cs … [truncated]
```

#### 5758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41766` → after: `L42371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42371) · [Before (L41766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41766)

```diff
-   40826: (ss, Ms, qs) => {
+   40866: (ss, Cs, ts) => {
```

#### 5759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41771-L41772` → after: `L42376-L42378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42376-L42378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42376-L42378) · [Before (L41771-L41772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41771-L41772)

```diff
-       e: () => as,
-       i: () => gs,
+       d: () => os,
+       g: () => Os,
+       k: () => ks,
```

#### 5760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41774-L41775` → after: `L42380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42380) · [Before (L41774-L41775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41774-L41775)

```diff
-       p: () => Ys,
-       r: () => bs
+       p: () => Ps
```

#### 5761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41777-L41778` → after: `L42382-L42383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42382-L42383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42382-L42383) · [Before (L41777-L41778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41777-L41778)

```diff
-     const as = {
-       bC: 0,
+     const os = {
+       ZJ: 0,
```

#### 5762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41783` → after: `L42388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42388) · [Before (L41783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41783)

```diff
-       if (!Ms || !qs || !Ps) return as;
+       if (!Cs || !ts || !ks) return os;
```

#### 5763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41785` → after: `L42390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42390) · [Before (L41785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41785)

```diff
-       const vs = Ys ? ss.bC + bs : 0;
+       const zs = Es ? ss.ZJ + Ps : 0;
```

#### 5764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41787` → after: `L42392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42392) · [Before (L41787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41787)

```diff
-         bC: vs,
+         ZJ: zs,
```

#### 5765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41796-L41797` → after: `L42401-L42402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42401-L42402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42401-L42402) · [Before (L41796-L41797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41796-L41797)

```diff
-     function gs(ss, Ms, qs, Ps, as) {
-       return ss && Ms && (0 !== qs[0] && !Ps || 0 !== qs[2] && !as)
+     function Os(ss, Cs, ts, ks, os) {
+       return ss && Cs && (0 !== ts[0] && !ks || 0 !== ts[2] && !os)
```

#### 5766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41800` → after: `L42405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42405) · [Before (L41800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41800)

```diff
-   8157: (ss, Ms, qs) => {
+   8374: (ss, Cs, ts) => {
```

#### 5767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41802-L41804` → after: `L42407-L42409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42407-L42409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42407-L42409) · [Before (L41802-L41804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41802-L41804)

```diff
-       d: () => Xs,
-       e: () => as,
-       i: () => ds
+       e: () => xs,
+       f: () => os,
+       g: () => Ds
```

#### 5768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41806` → after: `L42411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42411) · [Before (L41806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41806)

```diff
-     var Ps = qs(8162);
+     var ks = ts(8381);
```

#### 5769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41808` → after: `L42413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42413) · [Before (L41808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41808)

```diff
-     function as(ss, Ms) {
+     function os(ss, Cs) {
```

#### 5770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41819` → after: `L42424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42424) · [Before (L41819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41819)

```diff
-         this.mM = 0, this.sq = 0, this.yVelocity = 0
+         this.kt = 0, this.ot = 0, this.yVelocity = 0
```

#### 5771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41822` → after: `L42427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42427) · [Before (L41822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41822)

```diff
-         this.mM = 0, this.sq = 0, this.yVelocity = 0
+         this.kt = 0, this.ot = 0, this.yVelocity = 0
```

#### 5772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41827-L41829` → after: `L42432-L42434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42432-L42434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42432-L42434) · [Before (L41827-L41829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41827-L41829)

```diff
-       let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
-       ss.mM = Ms ? Math.min(ss.mM + bs / Ys * as, bs) : 0, 0 === qs ? ss.sq = 0 : Ps ? ss.sq = as : ss.sq += as;
-       const Xs = Math.min(ss.sq, Ys) / Ys,
+       let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       ss.kt = Cs ? Math.min(ss.kt + Ps / Es * os, Ps) : 0, 0 === ts ? ss.ot = 0 : ks ? ss.ot = os : ss.ot += os;
+       const xs = Math.min(ss.ot, Es) / Es,
```

#### 5773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41831` → after: `L42436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42436) · [Before (L41831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41831)

```diff
-       return ss.yVelocity *= Math.pow(Fs, as), Math.abs(ss.yVelocity) < zs && (ss.yVelocity = 0), ds
+       return ss.yVelocity *= Math.pow(hs, os), Math.abs(ss.yVelocity) < ps && (ss.yVelocity = 0), Ds
```

#### 5774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41834` → after: `L42439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42439) · [Before (L41834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41834)

```diff
-   41531: (ss, Ms, qs) => {
+   41594: (ss, Cs, ts) => {
```

#### 5775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41836-L41837` → after: `L42441-L42442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42441-L42442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42441-L42442) · [Before (L41836-L41837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41836-L41837)

```diff
-       d: () => as,
-       e: () => Ps
+       c: () => os,
+       f: () => ks
```

#### 5776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41840-L41841` → after: `L42445-L42446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42445-L42446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42445-L42446) · [Before (L41840-L41841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41840-L41841)

```diff
-       as = 90;
-     Math.min(Ps, as)
+       os = 90;
+     Math.min(ks, os)
```

#### 5777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41843` → after: `L42448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42448) · [Before (L41843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41843)

```diff
-   40674: (ss, Ms, qs) => {
+   40715: (ss, Cs, ts) => {
```

#### 5778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41845-L41846` → after: `L42450-L42451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42450-L42451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42450-L42451) · [Before (L41845-L41846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41845-L41846)

```diff
-       c: () => vs,
-       e: () => bs,
+       b: () => zs,
+       d: () => Ps,
```

#### 5779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41849-L41851` → after: `L42454-L42456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42454-L42456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42454-L42456) · [Before (L41849-L41851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41849-L41851)

```diff
-     var Ps = qs(462),
-       as = qs.n(Ps),
-       Ys = qs(450);
+     var ks = ts(416),
+       os = ts.n(ks),
+       Es = ts(404);
```

#### 5780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41854` → after: `L42459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42459) · [Before (L41854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41854)

```diff
-     const ts = ["b", 0, 1, 8, "c", 193, "i", "g", "e", "f", 4, 255, "length", 23, 217, 246, "undefined", void 0, 205, 240, 131, "a", 63, 6, "fromCodePoint", 7, 12, "push", 181, 97, 2, "h", 54, 91, 94, 8191, 88, 13, 14, "d", 29, 84, 124, 66, 179, 243, 49, 81, 44, 111, 9, 25, 174,  … [truncated]
+     const ws = [22, 0, 1, 8, 75, 45, 9, 7, "e", 6, 25, 255, "length", "b", "d", 37, 4, "undefined", void 0, 2, "c", 63, "fromCodePoint", 12, "push", 225, 33, 96, "h", 170, 78, "i", 91, 226, "f", 8191, 88, 13, 14, 89, 228, 120, 137, 121, 238, 3, 86, 98, 99, 100, 105, "a", 5, "PI", … [truncated]
```

#### 5781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41857-L41858` → after: `L42462-L42463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42462-L42463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42462-L42463) · [Before (L41857-L41858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41857-L41858)

```diff
-       return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
-         for (Ss(ss[ts[12]] = ts[2], ss[-ts[5]] = 'KZPWMs^,G+aLr~(fB>ju97$*gb5kwz2./AC]x<y}4@cDTniHEltVqOQYNeJpFRhomU!;S?dI`%v:8_"#6={[013&)|X', ss[ts[0]] = "" + (ss[ts[1]] || ""), ss[ts[4]] = ss[ts[0]].length, ss[ts[10]] = [], ss[ts[8]] = ts[1], ss[ts[9]] = ts[1], ss[ts[7]] = -ts … [truncated]
+       return ss[ws[12]] = ws[2], typeof hs[ss[ws[1]]] === ws[17] ? hs[ss[ws[1]]] = function(...ss) {
+         for (Vs(ss[ws[12]] = ws[2], ss[-ws[5]] = 'Ux.[c4dvei]L9=K+(Wk*30JVslRT%_>!1,?#~`$I2;}@q|HjG/fO^tMmFSENu6"Z:8whoz{DQCn5Bg<PrA&7y)YXbap', ss[ws[0]] = "" + (ss[ws[1]] || ""), ss[-ws[4]] = ss[ws[0]].length, ss[-ws[10]] = [], ss[ws[8]] = ws[1], ss[ws[9]] = ws[1], ss[ws[7]] = - … [truncated]
```

#### 5782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41862` → after: `L42467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42467) · [Before (L41862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41862)

```diff
-               Ss(ss[ts[7]] += ss[ts[6]] * ts[33], ss[ts[8]] |= ss[ts[7]] << ss[ts[9]], ss[ts[9]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
+               Vs(ss[ws[7]] += ss[ws[6]] * ws[32], ss[ws[8]] |= ss[ws[7]] << ss[ws[9]], ss[ws[9]] += (ss[ws[7]] & ws[35]) > ws[36] ? ws[37] : ws[38]);
```

#### 5783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41864-L41865` → after: `L42469-L42470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42469-L42470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42469-L42470) · [Before (L41864-L41865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41864-L41865)

```diff
-                 Ss(ss[ts[10]].push(ss[ts[8]] & ts[11]), ss[ts[8]] >>= ts[3], ss[ts[9]] -= ts[3])
-               } while (ss[ts[9]] > ts[25]);
+                 Vs(ss[-ws[10]].push(ss[ws[8]] & ws[11]), ss[ws[8]] >>= ws[3], ss[ws[9]] -= ws[3])
+               } while (ss[ws[9]] > ws[7]);
```

#### 5784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41867` → after: `L42472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42472) · [Before (L41867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41867)

```diff
-             } return ss[ts[7]] > -ts[2] && ss[ts[10]].push((ss[ts[8]] | ss[ts[7]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
+             } return ss[ws[7]] > -ws[2] && ss[-ws[10]].push((ss[ws[8]] | ss[ws[7]] << ss[ws[9]]) & ws[11]), As(ss[-ws[10]])
```

#### 5785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41872` → after: `L42477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42477) · [Before (L41872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41872)

```diff
-       return ss[ts[12]] = ts[2], typeof ds !== ts[16] && ds ? (new ds).decode(new os(ss[ts[1]])) : typeof Bs !== ts[16] && Bs ? Bs.from(ss[ts[1]]).toString("utf-8") : Ds(ss[ts[1]])
+       return ss[ws[12]] = ws[2], typeof Ds !== ws[17] && Ds ? (new Ds).decode(new qs(ss[ws[1]])) : typeof fs !== ws[17] && fs ? fs.from(ss[ws[1]]).toString("utf-8") : Ms(ss[ws[1]])
```

#### 5786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41876-L41877` → after: `L42481-L42482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42481-L42482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42481-L42482) · [Before (L41876-L41877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41876-L41877)

```diff
-     Ss(Fs = {}, zs = ["ao.2B[mgWF6FJ~F*~5xzgeSiPeoL9IG", '=U|Gw"%Z|(/p=g<<)(#8cR5G?Q].y~KgNV$+M`~o}~~2*t$C', "4Q)^iS}e9+CU:5_uUEqa", "gI.wX852mjc7C<1@,v#qA1*@^", "WD0z6xcJZ!q?((uw#K", "<Q&qpibORjG:wk<<F.YM<pjP,", 'F+P`}Sk,NUsVgIi5rjB+oYG2v(J_P5GbWF5:C"JPum3d:W(ksQ/+XQe*cU5', "VeA … [truncated]
-       Ss(ss[ts[12]] = ts[1], ss[ts[0]] = [function() {
+     Vs(hs = {}, ps = ["P|aeYDce*98C}$a(SMz]k<l*w*iVT&U@", "0Dc4xI!vt:U<YK,}yU", "D|J!D?,;wS$%8Q?s]S]T}/SjPZ}N(7BRdcX^UEv*UZ3z?E:~vSHv", "hGS1?<%>]Kj/kA?WUH+<#r:9<N,QhK*;5oAO>", "h|#n#<W*OS,Bk$J;Iim/a,cEw9`", "e_fQcnU", "08%!lBr9PeO%6c", "yKji(feEx+k=(j=*`u|cW", "aL;5Wz_An3v=[RC$7 … [truncated]
+       Vs(ss[ws[12]] = ws[1], ss[-ws[15]] = [function() {
```

#### 5787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41885` → after: `L42490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42490) · [Before (L41885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41885)

```diff
-       }], ss[ts[2]] = ts[17], ss[ts[13]] = []);
+       }], ss[ws[13]] = ws[18], ss[ws[0]] = []);
```

#### 5788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41887` → after: `L42492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42492) · [Before (L41887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41887)

```diff
-         Ss(ss[ts[2]] = Object, ss[ts[13]][ts[27]]("".__proto__.constructor.name))
+         Vs(ss[ws[13]] = Object, ss[ws[0]][ws[24]]("".__proto__.constructor.name))
```

#### 5789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41889-L41892` → after: `L42494-L42497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42494-L42497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42494-L42497) · [Before (L41889-L41892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41889-L41892)

```diff
-       ss: for (ss[-ts[14]] = ts[1]; ss[-ts[14]] < ss[ts[0]][ts[12]]; ss[-ts[14]]++) try {
-         for (ss[ts[2]] = ss[ts[0]][ss[-ts[14]]](), ss[-ts[15]] = ts[1]; ss[-ts[15]] < ss[ts[13]][ts[12]]; ss[-ts[15]]++)
-           if (typeof ss[ts[2]][ss[ts[13]][ss[-ts[15]]]] === ts[16]) continue ss;
-         return ss[ts[2]]
+       ss: for (ss[ws[14]] = ws[1]; ss[ws[14]] < ss[-ws[15]][ws[12]]; ss[ws[14]]++) try {
+         for (ss[ws[13]] = ss[-ws[15]][ss[ws[14]]](), ss[ws[16]] = ws[1]; ss[ws[16]] < ss[ws[0]][ws[12]]; ss[ws[16]]++)
+           if (typeof ss[ws[13]][ss[ws[0]][ss[ws[16]]]] === ws[17]) continue ss;
+         return ss[ws[13]]
```

#### 5790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41894-L41896` → after: `L42499-L42501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42499-L42501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42499-L42501) · [Before (L41894-L41896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41894-L41896)

```diff
-       return ss[ts[2]] || this
-     }() || {}, ds = Xs.TextDecoder, os = Xs.Uint8Array, Bs = Xs.hz, Os = Xs.String || String, is = Xs.Array || Array, Ds = function(...ss) {
-       return Ss(ss[ts[12]] = ts[1], ss[-ts[28]] = new is(ts[69]), ss[ts[2]] = Os[ts[24]] || Os.fromCharCode, ss[ts[18]] = []),
+       return ss[ws[13]] || this
+     }() || {}, Ds = xs.TextDecoder, qs = xs.Uint8Array, fs = xs.lx, Hs = xs.String || String, Ts = xs.Array || Array, Ms = function(...ss) {
+       return Vs(ss[ws[12]] = ws[1], ss[ws[25]] = new Ts(ws[72]), ss[-ws[26]] = Hs[ws[22]] || Hs.fromCharCode, ss[ws[19]] = []),
```

#### 5791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41898-L41899` → after: `L42503-L42504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42503-L42504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42503-L42504) · [Before (L41898-L41899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41898-L41899)

```diff
-           for (Ss(Ms[ts[12]] = ts[2], Ms[ts[21]] = ts[17], Ms[-ts[20]] = ts[17], Ms[ts[19]] = Ms[ts[1]][ts[12]], ss[ts[18]][ts[12]] = ts[1]), Ms[ts[10]] = ts[1]; Ms[ts[10]] < Ms[ts[19]];) Ss(Ms[-ts[20]] = Ms[ts[1]][Ms[ts[10]]++], Ms[-ts[20]] <= ts[68] ? Ms[ts[21]] = Ms[-ts[20]] : … [truncated]
-           return ss[ts[18]].join("")
+           for (Vs(Cs[ws[12]] = ws[2], Cs[ws[2]] = ws[18], Cs[ws[19]] = ws[18], Cs[ws[20]] = Cs[ws[1]][ws[12]], ss[ws[19]][ws[12]] = ws[1]), Cs[ws[16]] = ws[1]; Cs[ws[16]] < Cs[ws[20]];) Vs(Cs[ws[19]] = Cs[ws[1]][Cs[ws[16]]++], Cs[ws[19]] <= ws[71] ? Cs[ws[2]] = Cs[ws[19]] : Cs[ws … [truncated]
+           return ss[ws[19]].join("")
```

#### 5792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41902-L41905` → after: `L42507-L42510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42507-L42510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42507-L42510) · [Before (L41902-L41905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41902-L41905)

```diff
-     const Qs = as()[Gs(ts[29])](),
-       Ws = as()[Gs(ts[29])](),
-       Es = as()[Gs(ts[29])](),
-       cs = ts[26];
+     const us = os()[Xs(ws[27])](),
+       ns = os()[Xs(ws[27])](),
+       vs = os()[Xs(ws[27])](),
+       ls = ws[23];
```

#### 5793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41910-L41915` → after: `L42515-L42520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42515-L42520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42515-L42520) · [Before (L41910-L41915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41910-L41915)

```diff
-     Ss(bs = (ss, Ms, qs, Ps, as, bs, gs, vs, Xs) => {
-       function ds(ss) {
-         return typeof Fs[ss] === ts[16] ? Fs[ss] = function(...ss) {
-           for (Ss(ss[ts[12]] = ts[2], ss[ts[2]] = 'U*0`_Z@qno}t=?9lNh/|CF%p{eJuM]yigRXz84LYvmBdS+b>DAP,#a~Iw7E3jV1!x$GQ5^K.f&s<2)HTk(rW:O"[c6;', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[4]] = ss[ts[30]].length, ss[ts[39]] = [], ss[-ts[34]] = ts[1], ss[ts[9]] = ts[1], ss[ts[7]]  … [truncated]
-             if (ss[-ts[32]] = ss[ts[2]].indexOf(ss[ts[30]][ss[ts[31]]]), ss[-ts[32]] !== -ts[2])
-               if (ss[ts[7]] < ts[1]) ss[ts[7]] = ss[-ts[32]];
+     Vs(Ps = (...ss) => {
+       function Cs(...ss) {
+         return ss[ws[12]] = ws[2], typeof hs[ss[ws[1]]] === ws[17] ? hs[ss[ws[1]]] = function(...ss) {
+           for (Vs(ss[ws[12]] = ws[2], ss[-ws[30]] = 'B`e<Al_rtiI2E?"nXdzW+:gF60K;ZjD(!)R~yNCf.HcwuV&=L/mb1QMJ@P4sG]^xTq#93[Y%7>k|$*5Shao{Up,}v8O', ss[ws[19]] = "" + (ss[ws[1]] || ""), ss[ws[29]] = ss[ws[19]].length, ss[ws[16]] = [], ss[-ws[33]] = ws[1], ss[ws[34]] = ws[1], ss[ws[ … [truncated]
+             if (ss[ws[31]] = ss[-ws[30]].indexOf(ss[ws[19]][ss[ws[28]]]), ss[ws[31]] !== -ws[2])
+               if (ss[ws[7]] < ws[1]) ss[ws[7]] = ss[ws[31]];
```

#### 5794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41917` → after: `L42522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42522) · [Before (L41917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41917)

```diff
-                 Ss(ss[ts[7]] += ss[-ts[32]] * ts[33], ss[-ts[34]] |= ss[ts[7]] << ss[ts[9]], ss[ts[9]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
+                 Vs(ss[ws[7]] += ss[ws[31]] * ws[32], ss[-ws[33]] |= ss[ws[7]] << ss[ws[34]], ss[ws[34]] += (ss[ws[7]] & ws[35]) > ws[36] ? ws[37] : ws[38]);
```

#### 5795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41919-L41920` → after: `L42524-L42525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42524-L42525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42524-L42525) · [Before (L41919-L41920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41919-L41920)

```diff
-                   Ss(ss[ts[39]].push(ss[-ts[34]] & ts[11]), ss[-ts[34]] >>= ts[3], ss[ts[9]] -= ts[3])
-                 } while (ss[ts[9]] > ts[25]);
+                   Vs(ss[ws[16]].push(ss[-ws[33]] & ws[11]), ss[-ws[33]] >>= ws[3], ss[ws[34]] -= ws[3])
+                 } while (ss[ws[34]] > ws[7]);
```

#### 5796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41922-L41923` → after: `L42527-L42528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42527-L42528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42527-L42528) · [Before (L41922-L41923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41922-L41923)

```diff
-               } return ss[ts[7]] > -ts[2] && ss[ts[39]].push((ss[-ts[34]] | ss[ts[7]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[39]])
-         }(zs[ss]) : Fs[ss]
+               } return ss[ws[7]] > -ws[2] && ss[ws[16]].push((ss[-ws[33]] | ss[ws[7]] << ss[ws[34]]) & ws[11]), As(ss[ws[16]])
+         }(ps[ss[ws[1]]]) : hs[ss[ws[1]]]
```

#### 5797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41925` → after: `L42530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42530) · [Before (L41925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41925)

```diff
-       if (!Ms[ds(ts[58]) + ds(ts[59]) + ds(ts[60]) + ds(ts[61])]) {
+       if (ss[ws[12]] = ws[6], !ss[ws[2]][Xs(97) + Cs(ws[47]) + Cs(ws[48]) + Cs(ws[49])]) {
```

#### 5798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41927-L41929` → after: `L42532-L42534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42532-L42534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42532-L42534) · [Before (L41927-L41929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41927-L41929)

```diff
-           for (Ss(ss[ts[12]] = ts[2], ss[-ts[41]] = '$:(3]vx&[{Va<IXi7r2YUbc4|u`"A?>MLyW)1.l=K%6pR;8jgd+Dk/G_B~Qo#Hf}ztE0FP@Ne!wJ9ST,*CmsOhZq^5n', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[40]] = ss[ts[30]].length, ss[ts[10]] = [], ss[ts[43]] = ts[1], ss[ts[9]] = ts[1], ss[-ts[4 … [truncated]
-             if (ss[ts[6]] = ss[-ts[41]].indexOf(ss[ts[30]][ss[-ts[37]]]), ss[ts[6]] !== -ts[2])
-               if (ss[-ts[42]] < ts[1]) ss[-ts[42]] = ss[ts[6]];
+           for (Vs(ss[ws[12]] = ws[2], ss[-ws[40]] = 'NdSTArHVpBCJ)vUcjg$:{6[sok>eD=_i7QqPwIZEXL3%yOa&|!`R5tl@82]u4KFfG1M*";h~m(b+WY<0^#9}zx.?,/n', ss[ws[39]] = "" + (ss[ws[1]] || ""), ss[ws[20]] = ss[ws[39]].length, ss[ws[14]] = [], ss[ws[8]] = ws[1], ss[ws[34]] = ws[1], ss[ws[7] … [truncated]
+             if (ss[ws[31]] = ss[-ws[40]].indexOf(ss[ws[39]][ss[ws[28]]]), ss[ws[31]] !== -ws[2])
+               if (ss[ws[7]] < ws[1]) ss[ws[7]] = ss[ws[31]];
```

#### 5799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41931` → after: `L42536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42536) · [Before (L41931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41931)

```diff
-                 Ss(ss[-ts[42]] += ss[ts[6]] * ts[33], ss[ts[43]] |= ss[-ts[42]] << ss[ts[9]], ss[ts[9]] += (ss[-ts[42]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
+                 Vs(ss[ws[7]] += ss[ws[31]] * ws[32], ss[ws[8]] |= ss[ws[7]] << ss[ws[34]], ss[ws[34]] += (ss[ws[7]] & ws[35]) > ws[36] ? ws[37] : ws[38]);
```

#### 5800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41933-L41936` → after: `L42538-L42541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42538-L42541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42538-L42541) · [Before (L41933-L41936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41933-L41936)

```diff
-                   Ss(ss[ts[10]].push(ss[ts[43]] & ts[11]), ss[ts[43]] >>= ts[3], ss[ts[9]] -= ts[3])
-                 } while (ss[ts[9]] > ts[25]);
-                 ss[-ts[42]] = -ts[2]
-               } return ss[-ts[42]] > -ts[2] && ss[ts[10]].push((ss[ts[43]] | ss[-ts[42]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
+                   Vs(ss[ws[14]].push(ss[ws[8]] & ws[11]), ss[ws[8]] >>= ws[3], ss[ws[34]] -= ws[3])
+                 } while (ss[ws[34]] > ws[7]);
+                 ss[ws[7]] = -ws[2]
+               } return ss[ws[7]] > -ws[2] && ss[ws[14]].push((ss[ws[8]] | ss[ws[7]] << ss[ws[34]]) & ws[11]), As(ss[ws[14]])
```

#### 5801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41940` → after: `L42545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42545) · [Before (L41940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41940)

```diff
-           return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = Es(zs[ss[ts[1]]]) : Fs[ss[ts[1]]]
+           return ss[ws[12]] = ws[2], typeof hs[ss[ws[1]]] === ws[17] ? hs[ss[ws[1]]] = fs(ps[ss[ws[1]]]) : hs[ss[ws[1]]]
```

#### 5802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41944-L41959` → after: `L42572-L42580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42572-L42580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42572-L42580) · [Before (L41944-L41959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41944-L41959)

```diff
-           ss[ts[12]] = ts[1]
-         }
-         ps(102) + "9" in Us && Hs(), Ms[ps(112) + ps(113) + ps(ts[71])] = vs
-       }
-       Ss(Ms[ds(ts[58]) + ds(ts[59]) + ds(ts[60]) + ds(ts[61])] = !0, Ms[ds(ts[58]) + ds(115) + ds(116) + ds(117)] = Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])]);
-       let os = as;
-       as === ts[1] && bs !== ts[1] && (os = ts[2]);
-       const Bs = vs + (os < ts[1] ? -bs : bs) * (as !== ts[1] ? Math[ts[62]] / ts[10] : Math[ts[62]] / ts[30]),
-         Os = Ys[ts[8]][ds(121)](Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])], Bs),
-         is = Xs / ts[75],
-         Ds = Os * (ts[2] - Math[ds(122)](-cs * is)),
-         Gs = Ps[ds(123) + "te"] * is,
-         Qs = Ys[ts[8]][ds(ts[42])](Ds, -Gs, Gs);
-       Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] = (Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] + Qs) % (Math[ts[62]] * ts[30]);
-       const Ws = Ys[ts[8]][ds(ts[42])](Math[ds(ts[67])](Os) / (Math[ts[62]] / ts[30]), ts[1], ts[2]);
-       os !== ts[1] ? Ss(qs.heading = os > ts[1] ? Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] : Ms[ds(ts[63]) + ds(ts[64]) + ds(ts[65])] + Math[ts[62]], qs[ts[66]] = gs * Math[ds(ts[67])](os) * (ts[2] - Ps[ds(126) + ds(ts[68]) + ds(ts[69]) + ds(ts[65])] * Ws)) : qs[ts[66]] = ts[1]
+           function Cs() {}
+           ss[ws[12]] = ws[1], Vs(ss[ws[63]] = function(...ss) {
+             for (Vs(ss[ws[12]] = ws[19], ss[-ws[61]] = ws[1], ss[-ws[60]] = ws[1], ss[ws[20]] = new Cs(ws[1]), ss[ws[52]] = ss[ws[20]], ss[ws[8]] = ss[ws[1]], ss[ws[58]] = ss[ws[2]]); ss[ws[8]] !== ws[59] || ss[ws[58]] !== ws[59];) Vs(ss[-ws[60]] = (ss[ws[8]] ? ss[ws[8]].val : ws … [truncated]
+             return ss[-ws[61]] && (ss[ws[52]].next = new Cs(ss[-ws[61]])), ss[ws[20]].next
+           }, console.log(ss[ws[63]]))
+         }
+         return Cs(117) + "R" in Ss && Ms(), void(ss[ws[19]][ws[64]] = ws[1])
+       }
+       Vs(ss[ws[19]].heading = ss[ws[51]] > ws[1] ? ss[ws[2]][Cs(ws[54]) + Cs(ws[55]) + Cs(ws[56])] : ss[ws[2]][Cs(ws[54]) + Cs(ws[55]) + Cs(ws[56])] + Math[ws[53]], ss[ws[19]][ws[64]] = ss[ws[9]] * Math[Cs(ws[65])](ss[ws[51]]) * (ws[2] - ss[ws[45]][Cs(118) + Cs(119) + Cs(ws[41])  … [truncated]
```

#### 5803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41962-L41965` → after: `L42583-L42586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42583-L42586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42583-L42586) · [Before (L41962-L41965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41962-L41965)

```diff
-         return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
-           for (Ss(ss[ts[12]] = ts[2], ss[-ts[70]] = 'PAF&f^C{gLxK/k)DrvMX4@m5hdG}ZT9sz*yWJp$`?cUVnYlH+j|I;%qb.iSE]Q,N7a<6=t3BoRuw#O(1~0[2!>8_"e:', ss[ts[30]] = "" + (ss[ts[1]] || ""), ss[ts[55]] = ss[ts[30]].length, ss[ts[10]] = [], ss[ts[8]] = ts[1], ss[ts[23]] = ts[1], ss[ts[7] … [truncated]
-             if (ss[-ts[68]] = ss[-ts[70]].indexOf(ss[ts[30]][ss[ts[31]]]), ss[-ts[68]] !== -ts[2])
-               if (ss[ts[7]] < ts[1]) ss[ts[7]] = ss[-ts[68]];
+         return ss[ws[12]] = ws[2], typeof hs[ss[ws[1]]] === ws[17] ? hs[ss[ws[1]]] = function(...ss) {
+           for (Vs(ss[ws[12]] = ws[2], ss[ws[2]] = 'u={40x~(+}9![2#<N^npmEyDUtgrC7v?/i)&*TK5>s1ahSlX6A]8"qZ;O%3Idzbw:Y.cHBPkFJ_MjW@R|fG`oVeQ,L$', ss[ws[13]] = "" + (ss[ws[1]] || ""), ss[ws[45]] = ss[ws[13]].length, ss[ws[14]] = [], ss[-ws[66]] = ws[1], ss[ws[9]] = ws[1], ss[ws[7]] … [truncated]
+             if (ss[ws[6]] = ss[ws[2]].indexOf(ss[ws[13]][ss[ws[3]]]), ss[ws[6]] !== -ws[2])
+               if (ss[ws[7]] < ws[1]) ss[ws[7]] = ss[ws[6]];
```

#### 5804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41967` → after: `L42588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42588) · [Before (L41967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41967)

```diff
-                 Ss(ss[ts[7]] += ss[-ts[68]] * ts[33], ss[ts[8]] |= ss[ts[7]] << ss[ts[23]], ss[ts[23]] += (ss[ts[7]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
+                 Vs(ss[ws[7]] += ss[ws[6]] * ws[32], ss[-ws[66]] |= ss[ws[7]] << ss[ws[9]], ss[ws[9]] += (ss[ws[7]] & ws[35]) > ws[36] ? ws[37] : ws[38]);
```

#### 5805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41969-L41970` → after: `L42590-L42591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42590-L42591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42590-L42591) · [Before (L41969-L41970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41969-L41970)

```diff
-                   Ss(ss[ts[10]].push(ss[ts[8]] & ts[11]), ss[ts[8]] >>= ts[3], ss[ts[23]] -= ts[3])
-                 } while (ss[ts[23]] > ts[25]);
+                   Vs(ss[ws[14]].push(ss[-ws[66]] & ws[11]), ss[-ws[66]] >>= ws[3], ss[ws[9]] -= ws[3])
+                 } while (ss[ws[9]] > ws[7]);
```

#### 5806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41972` → after: `L42593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42593) · [Before (L41972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41972)

```diff
-               } return ss[ts[7]] > -ts[2] && ss[ts[10]].push((ss[ts[8]] | ss[ts[7]] << ss[ts[23]]) & ts[11]), Zs(ss[ts[10]])
+               } return ss[ws[7]] > -ws[2] && ss[ws[14]].push((ss[-ws[66]] | ss[ws[7]] << ss[ws[9]]) & ws[11]), As(ss[ws[14]])
```

#### 5807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41975-L41978` → after: `L42596-L42607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42596-L42607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42596-L42607) · [Before (L41975-L41978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41975-L41978)

```diff
-       ss[ts[12]] = ts[30];
-       const qs = ss[ts[2]][Ms(129) + Ms(130) + Ms(ts[20]) + Ms(132)],
-         Ps = ss[ts[1]].nPs;
-       return Ys[ts[8]][Ms(133)](qs + Ys[ts[8]][Ms(134)](qs, ss[ts[2]][Ms(135) + Ms(136) + Ms(137)]) * Ps, Math[ts[62]] * ts[30])
+       ss[ws[12]] = ws[19], Cs(ws[43]) + "X" in Ss && function(...ss) {
+         Vs(ss[ws[12]] = ws[1], ss[-ws[70]] = function(...ss) {
+           for (Vs(ss[ws[12]] = ws[2], ss[-ws[54]] = ws[1], ss[ws[67]] = {}, ss[ws[20]] = ws[1], ss[-ws[69]] = ws[1], ss[ws[68]] = ws[1], ss[ws[34]] = ss[ws[1]].length), ss[ws[7]] = ws[1]; ss[ws[7]] < ss[ws[34]]; ss[ws[7]]++) {
+             for (Vs(ss[ws[67]] = {}, ss[ws[20]] = ws[1], ss[-ws[69]] = ws[2]), ss[ws[28]] = ss[ws[7]] + ws[2]; ss[ws[28]] < ss[ws[34]]; ss[ws[28]]++) ss[ws[1]][ss[ws[7]]].x !== ss[ws[1]][ss[ws[28]]].x || ss[ws[1]][ss[ws[7]]].y !== ss[ws[1]][ss[ws[28]]].y ? (ss[ws[1]][ss[ws[7]]].y … [truncated]
+             Vs(ss[ws[20]] += ss[-ws[69]], ss[-ws[54]] = Math.max(ss[-ws[54]], ss[ws[20]]))
+           }
+           return ss[-ws[54]]
+         }, console.log(ss[-ws[70]]))
+       }();
+       const ts = ss[ws[2]][Cs(122) + Cs(123) + Cs(124)],
+         ks = ss[ws[1]].dks;
+       return Es[ws[14]][Cs(125)](ts + Es[ws[14]][Cs(126)](ts, ss[ws[2]][Cs(ws[71]) + Cs(ws[72]) + Cs(129)]) * ks, Math[ws[53]] * ws[19])
```

#### 5808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41981-L41984` → after: `L42610-L42615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42610-L42615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42610-L42615) · [Before (L41981-L41984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41981-L41984)

```diff
-         return ss[ts[12]] = ts[2], typeof Fs[ss[ts[1]]] === ts[16] ? Fs[ss[ts[1]]] = function(...ss) {
-           for (Ss(ss[ts[12]] = ts[2], ss[-ts[71]] = 'z@0u`6A>x~d,DnB&$JQEy+532g%iHO:X^UT/R<}];M4)!_KL?1WsC(tPlZYbc#|=V"hFqv.Iaf{w*9emkGN7[8Sojrp', ss[ts[0]] = "" + (ss[ts[1]] || ""), ss[ts[55]] = ss[ts[0]].length, ss[ts[10]] = [], ss[-ts[72]] = ts[1], ss[ts[9]] = ts[1], ss[ts[25] … [truncated]
-             if (ss[ts[6]] = ss[-ts[71]].indexOf(ss[ts[0]][ss[ts[31]]]), ss[ts[6]] !== -ts[2])
-               if (ss[ts[25]] < ts[1]) ss[ts[25]] = ss[ts[6]];
+         return ss[ws[12]] = ws[2], typeof hs[ss[ws[1]]] === ws[17] ? hs[ss[ws[1]]] = function(ss) {
+           var Cs, ts, ks, os, Es, Ps, Os;
+           for (Vs(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = ws[1], Es = ws[1], Ps = -ws[2]), Os = ws[1]; Os < ts; Os++) {
+             var zs = 'M;1}$,x#w0QoD>^SC<_8P"({]HTncWhUtjkqZI)rB3f~J2ia9%7m4lve@!E&?X5YsALdu6RyFbK[+pzG*V:N./|`Og='.indexOf(Cs[Os]);
+             if (zs !== -ws[2])
+               if (Ps < ws[1]) Ps = zs;
```

#### 5809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41986` → after: `L42617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42617) · [Before (L41986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41986)

```diff
-                 Ss(ss[ts[25]] += ss[ts[6]] * ts[33], ss[-ts[72]] |= ss[ts[25]] << ss[ts[9]], ss[ts[9]] += (ss[ts[25]] & ts[35]) > ts[36] ? ts[37] : ts[38]);
+                 Vs(Ps += zs * ws[32], os |= Ps << Es, Es += (Ps & ws[35]) > ws[36] ? ws[37] : ws[38]);
```

#### 5810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41988-L41991` → after: `L42619-L42624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42619-L42624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42619-L42624) · [Before (L41988-L41991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41988-L41991)

```diff
-                   Ss(ss[ts[10]].push(ss[-ts[72]] & ts[11]), ss[-ts[72]] >>= ts[3], ss[ts[9]] -= ts[3])
-                 } while (ss[ts[9]] > ts[25]);
-                 ss[ts[25]] = -ts[2]
-               } return ss[ts[25]] > -ts[2] && ss[ts[10]].push((ss[-ts[72]] | ss[ts[25]] << ss[ts[9]]) & ts[11]), Zs(ss[ts[10]])
+                   Vs(ks.push(os & ws[11]), os >>= ws[3], Es -= ws[3])
+                 } while (Es > ws[7]);
+                 Ps = -ws[2]
+               }
+           }
+           return Ps > -ws[2] && ks.push((os | Ps << Es) & ws[11]), As(ks)
```

#### 5811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41994-L41999` → after: `L42627-L42650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42627-L42650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42627-L42650) · [Before (L41994-L41999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L41994-L41999)

```diff
-       ss[ts[12]] = ts[10], Ss(as()[Ms(ts[74])](Qs, ss[ts[1]][ts[73]][ts[1]], ts[1], ss[ts[1]][ts[73]][ts[30]]), as()[Ms(ts[74])](Ws, ts[1], ts[1], ts[2]), as().dJ(Ws, Ws, as()[Ms(139)], ss[ts[2]]));
-       const qs = as()[Ms(140)](Qs, Ws);
-       as().mo(Es, Qs, Ws, -qs);
-       const Ps = ss[ts[55]] / ts[75],
-         Ys = ts[2] - Math[Ms(141)](-ss[ts[30]] * Ps);
-       Ss(as()[Ms(142)](Es, Es, -Ys * ss[ts[1]].Wb / Ps), ss[ts[1]][Ms(143) + Ms(144)](Es))
+       ss[ws[12]] = ws[16], Xs(130) + "N" in Ss && function(...ss) {
+         function Cs(...ss) {
+           return ss[ws[12]] = ws[2], ss[ws[1]][ws[2]] * ws[74] + (ss[ws[1]][ws[1]] < ws[1] ? ws[73] | ss[ws[1]][ws[1]] : ss[ws[1]][ws[1]])
+         }
+ 
+         function ts(ss) {
+           switch (((ss & ws[73]) !== ws[1]) * ws[2] + (ss < ws[1]) * ws[19]) {
+             case ws[1]:
+               return [ss % ws[73], Math.trunc(ss / ws[74])];
+             case ws[2]:
+               return [ss % ws[73] - ws[73], Math.trunc(ss / ws[74]) + ws[2]];
+             case ws[19]:
+               return [((ss + ws[73]) % ws[73] + ws[73]) % ws[73], Math.round(ss / ws[74])];
+             case ws[45]:
+               return [ss % ws[73], Math.trunc(ss / ws[74])]
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 5812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42002` → after: `L42653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42653) · [Before (L42002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42002)

```diff
-   41446: (ss, Ms, qs) => {
+   41500: (ss, Cs, ts) => {
```

#### 5813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42005` → after: `L42656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42656) · [Before (L42005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42005)

```diff
-       c: () => zs
+       e: () => ps
```

#### 5814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42008` → after: `L42659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42659) · [Before (L42008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42008)

```diff
-       as = .001,
+       os = .001,
```

#### 5815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42012-L42015` → after: `L42663-L42666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42663-L42666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42663-L42666) · [Before (L42012-L42015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42012-L42015)

```diff
-       const Ps = Math.floor(Ms.base[0] + as),
-         bs = Math.floor(Ms.max[0] - as),
-         gs = Math.floor(Ms.base[2] + as),
-         vs = Math.floor(Ms.max[2] - as);
+       const ks = Math.floor(Cs.base[0] + os),
+         Ps = Math.floor(Cs.max[0] - os),
+         Os = Math.floor(Cs.base[2] + os),
+         zs = Math.floor(Cs.max[2] - os);
```

#### 5816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42021-L42022` → after: `L42672-L42673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42672-L42673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42672-L42673) · [Before (L42021-L42022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42021-L42022)

```diff
-           const gs = Array.isArray(bs) ? bs : Ys;
-           for (let ss = 0; ss < gs.length; ss += 6) Ms.base[0] < zs + gs[ss + 3] - as && Ms.max[0] > zs + gs[ss] + as && Ms.base[1] < qs + gs[ss + 4] - as && Ms.max[1] > qs + gs[ss + 1] + as && Ms.base[2] < Ps + gs[ss + 5] - as && Ms.max[2] > Ps + gs[ss + 2] + as && qs + gs[ss +  … [truncated]
+           const Os = Array.isArray(Ps) ? Ps : Es;
+           for (let ss = 0; ss < Os.length; ss += 6) Cs.base[0] < ps + Os[ss + 3] - os && Cs.max[0] > ps + Os[ss] + os && Cs.base[1] < ts + Os[ss + 4] - os && Cs.max[1] > ts + Os[ss + 1] + os && Cs.base[2] < ks + Os[ss + 5] - os && Cs.max[2] > ks + Os[ss + 2] + os && ts + Os[ss +  … [truncated]
```

#### 5817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42028-L42032` → after: `L42679-L42683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42679-L42683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42679-L42683) · [Before (L42028-L42032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42028-L42032)

```diff
-       const Ps = Math.floor(Ms.base[0] + as),
-         Ys = Math.floor(Ms.max[0] - as),
-         bs = Math.floor(Ms.base[2] + as),
-         gs = Math.floor(Ms.max[2] - as);
-       for (let as = Ps; as <= Ys; as++)
+       const ks = Math.floor(Cs.base[0] + os),
+         Es = Math.floor(Cs.max[0] - os),
+         Ps = Math.floor(Cs.base[2] + os),
+         Os = Math.floor(Cs.max[2] - os);
+       for (let os = ks; os <= Es; os++)
```

#### 5818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42034` → after: `L42685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42685) · [Before (L42034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42034)

```diff
-           if (ss(as, qs, Ms)) return !0;
+           if (ss(os, ts, Cs)) return !0;
```

#### 5819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42039` → after: `L42690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42690) · [Before (L42039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42039)

```diff
-       return ss.Q_ && ss.Wb > 0 && ss.depenetrate && null === ss.E_
+       return ss.Y5 && ss.YP > 0 && ss.depenetrate && null === ss.Z2
```

#### 5820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42056` → after: `L42707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42707) · [Before (L42056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42056)

```diff
-       const os = Math.floor(ds.max[1] - as);
+       const qs = Math.floor(Ds.max[1] - os);
```

#### 5821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42062` → after: `L42713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42713) · [Before (L42062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42062)

```diff
-   41411: (ss, Ms, qs) => {
+   41467: (ss, Cs, ts) => {
```

#### 5822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42064-L42065` → after: `L42715-L42716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42715-L42716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42715-L42716) · [Before (L42064-L42065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42064-L42065)

```diff
-       b: () => as,
-       e: () => Ps
+       c: () => os,
+       f: () => ks
```

#### 5823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42068` → after: `L42719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42719) · [Before (L42068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42068)

```diff
-       as = Ps + 1e-4
+       os = ks + 1e-4
```

#### 5824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42070` → after: `L42721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42721) · [Before (L42070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42070)

```diff
-   40650: (ss, Ms, qs) => {
+   40689: (ss, Cs, ts) => {
```

#### 5825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42072-L42073` → after: `L42723-L42724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42723-L42724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42723-L42724) · [Before (L42072-L42073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42072-L42073)

```diff
-       c: () => Ps,
-       d: () => Ys
+       b: () => ks,
+       f: () => Es
```

#### 5826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42080` → after: `L42731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42731) · [Before (L42080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42080)

```diff
-           return void 0 !== as[Ps] ? [Ms, Ps] : [Ms, Ps.split(" ").at(-1)]
+           return void 0 !== os[ks] ? [Cs, ks] : [Cs, ks.split(" ").at(-1)]
```

#### 5827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42085` → after: `L42736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42736) · [Before (L42085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42085)

```diff
-         return null !== (Ms = as[this.suffixMapping[ss]]) && void 0 !== Ms ? Ms : []
+         return null !== (Cs = os[this.suffixMapping[ss]]) && void 0 !== Cs ? Cs : []
```

#### 5828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42088` → after: `L42739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42739) · [Before (L42088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42088)

```diff
-         const as = [...qs],
+         const os = [...ts],
```

#### 5829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42097` → after: `L42748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42748) · [Before (L42097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42097)

```diff
-           if (0 === as.length) {
+           if (0 === os.length) {
```

#### 5830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42103-L42104` → after: `L42754-L42755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42754-L42755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42754-L42755) · [Before (L42103-L42104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42103-L42104)

```diff
-           } = Ys, qs = as[Math.floor(ss.next() * as.length)];
-           Ms[qs] = (null !== (Fs = Ms[qs]) && void 0 !== Fs ? Fs : 0) + 1, Ms[qs] >= gs && as.splice(as.indexOf(qs), 1)
+           } = Es, ts = os[Math.floor(ss.next() * os.length)];
+           Cs[ts] = (null !== (hs = Cs[ts]) && void 0 !== hs ? hs : 0) + 1, Cs[ts] >= Os && os.splice(os.indexOf(ts), 1)
```

#### 5831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42109` → after: `L42760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42760) · [Before (L42109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42109)

```diff
-     const as = {
+     const os = {
```

#### 5832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42143-L42144` → after: `L42794-L43313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42794-L43313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L42794-L43313) · [Before (L42143-L42144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42143-L42144)

```diff
-   36387: () => {},
-   41111: ss => {
+   36467: () => {},
+   40251: (ss, Cs, ts) => {
+     var ks = {
+       "./67/67_Atlas.png": 29304,
+       "./67/67_Model.glb": 35344,
+       "./67/67_Reconstructed.glb": 35350,
+       "./67/variations/0_67_default.png": 29313,
+       "./Armour Collector/Armour Collector_Atlas.png": 29321,
+       "./Armour Collector/Armour Collector_Model.glb": 35352,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 35357,
+       "./Armour Collector/variations/0_armour collector_default.png": 29326,
+       "./Bear/BearSaddle_Atlas.png": 29332,
+       "./Bear/Bear_Atlas.png": 29338,
+       "./Bear/Bear_Model.glb": 35364,
+       "./Bear/variations/0_bear_default.png": 29343,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29348,
+ ... (504 more added lines; see GitHub link above)
```

#### 5833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42147` → after: `L43316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43316) · [Before (L42147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42147)

```diff
-   41014: ss => {
+   41056: ss => {
```

#### 5834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42150` → after: `L43319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43319) · [Before (L42150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42150)

```diff
-   41001: ss => {
+   41049: ss => {
```

#### 5835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42153` → after: `L43322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43322) · [Before (L42153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42153)

```diff
-   41018: ss => {
+   41059: ss => {
```

#### 5836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42156` → after: `L43325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43325) · [Before (L42156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42156)

```diff
-   40999: ss => {
+   41045: ss => {
```

#### 5837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42159` → after: `L43328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43328) · [Before (L42159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42159)

```diff
-   41009: ss => {
+   41052: ss => {
```

#### 5838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42162` → after: `L43331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43331) · [Before (L42162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42162)

```diff
-   40994: (ss, Ms, qs) => {
+   41037: (ss, Cs, ts) => {
```

#### 5839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42166-L42168` → after: `L43335-L43337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43335-L43337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43335-L43337) · [Before (L42166-L42168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42166-L42168)

```diff
-       j: () => as,
-       l: () => gs,
-       p: () => bs
+       i: () => os,
+       k: () => Os,
+       o: () => Ps
```

#### 5840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42180` → after: `L43349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43349) · [Before (L42180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42180)

```diff
-         fb: 512,
+         hO: 512,
```

#### 5841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42187` → after: `L43356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43356) · [Before (L42187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42187)

```diff
-       as = 32768,
+       os = 32768,
```

#### 5842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L42199` → after: `L43368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R43368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L43368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L43368) · [Before (L42199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L42199)

```diff
-         ["held", Ps.fb],
+         ["held", ks.hO],
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L4)

```diff
-   6364: (ss, Ms, qs) => {
+   6511: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L12-L13` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L11) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L12-L13)

```diff
-       p: () => AM,
-       s: () => NM,
+       q: () => st,
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L15-L16` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L13) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L15-L16)

```diff
-       v: () => dq,
-       z: () => Xq,
+       x: () => IC,
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L18` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L15-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L18)

```diff
-       C: () => lM
+       F: () => Dt,
+       J: () => xt,
+       N: () => YC,
+       P: () => UC
```

#### 5. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L20-L21)

```diff
-     var Ps = qs(2794);
-     const as = Function.prototype.toString,
+     var ks = ts(2822);
+     const os = Function.prototype.toString,
```

#### 6. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L59)

```diff
-       return ss === `function ${Ms}() { [native code] }` || ss === `function ${Ms}() {\n    [native code]\n}`
+       return ss === `function ${Cs}() { [native code] }` || ss === `function ${Cs}() {\n    [native code]\n}`
```

#### 7. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L62)

```diff
-       Hs = 1,
+       as = 1,
```

#### 8. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L78)

```diff
-           const ss = bs(as, bs, []);
+           const ss = Ps(os, Ps, []);
```

#### 9. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L81)

```diff
-           if ("function" !== typeof Os || "function" !== typeof gs || "function" !== typeof vs || "function" !== typeof Fs || "function" !== typeof zs || "function" !== typeof os || "function" !== typeof Xs || !Ss(bs(as, gs, []), "call") || !Ss(bs(as, vs, []), "apply") || !Ss(bs( … [truncated]
+           if ("function" !== typeof Hs || "function" !== typeof Os || "function" !== typeof zs || "function" !== typeof hs || "function" !== typeof ps || "function" !== typeof qs || "function" !== typeof xs || !Vs(Ps(os, Os, []), "call") || !Vs(Ps(os, zs, []), "apply") || !Vs(Ps( … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L113)

```diff
-       ks = ss >= 3 ? Is : bs, ns = ss % 3
+       cs = ss >= 3 ? bs : Ps, Bs = ss % 3
```

#### 11. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L136-L138` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L136-L138) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L136-L138)

```diff
-         Ps = qs.length > rs ? rs : qs.length,
-         as = `#${function(ss,Ms){const qs=ks(Rs,us,[Ms]);if(null===qs)return"s";const Ps=qs[1];if("ProxyObject"===Ps)return"p";if(""!==Ps)return ks(Cs,Ps,["bound "])?"b":"n";try{const Ms=As(ss,"name"),qs=void 0!==Ms&&ks(fs,Ms,["value"])?Ms.value:void 0;return"string"===typeof qs& … [truncated]
-       return ks(Ns, sM, [ss, as]), as
+         ks = ts.length > Ns ? Ns : ts.length,
+         os = `#${function(ss,Cs){const ts=cs(Ws,Ys,[Cs]);if(null===ts)return"s";const ks=ts[1];if("ProxyObject"===ks)return"p";if(""!==ks)return cs(rs,ks,["bound "])?"b":"n";try{const Cs=Us(ss,"name"),ts=void 0!==Cs&&cs(ys,Cs,["value"])?Cs.value:void 0;return"string"===typeof ts& … [truncated]
+       return cs(Is, sC, [ss, os]), os
```

#### 12. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L145)

```diff
-     var PM = qs(2808);
+     var kC = ts(2843);
```

#### 13. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L163)

```diff
-         native: new RegExp(`^function (get )?${qs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${ts}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 14. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L279)

```diff
-         return qq(qs, ss) ? IM(ss, !0) : `${IM(ss,!1)}${MM(qs??Ms)}`
+         return tt(ts, ss) ? cC(ss, !0) : `${cC(ss,!1)}${CC(ts??Cs)}`
```

#### 15. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L281)

```diff
-         return `${IM(ss,!1)}${MM(void 0)}`
+         return `${cC(ss,!1)}${CC(void 0)}`
```

#### 16. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L290)

```diff
-       return `wh:${qs}${Ms?"-dbg":""}:${Ps}`
+       return `wh:${ts}${Cs?"-dbg":""}:${ks}`
```

#### 17. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L421)

```diff
-             inSecureContext: as
+             inSecureContext: os
```

#### 18. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L423)

```diff
-           if (!bs) return !(as && !0 === globalThis.isSecureContext);
+           if (!Ps) return !(os && !0 === globalThis.isSecureContext);
```

#### 19. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L444)

```diff
-         return `${Ms}${MM(Fq(ss))}`
+         return `${Cs}${CC(ht(ss))}`
```

#### 20. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L446)

```diff
-         return `${Ms}${MM(void 0)}`
+         return `${Cs}${CC(void 0)}`
```

#### 21. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L467)

```diff
-         return Ws === ts || Ws === Gs ? (ks = Is, ns = Hs) : ks = bs, ss
+         return ns === ws || ns === Xs ? (cs = bs, Bs = as) : cs = Ps, ss
```

#### 22. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L481)

```diff
-             Ms((0, PM.q)());
+             Cs((0, kC.n)());
```

#### 23. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L503` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/99.js#L503) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/99.js#L503)

```diff
-       const ss = (0, Ps.t)();
+       const ss = (0, ks.s)();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (271 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   44606: (ss, Ms, qs) => {
+   44658: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var Ps = qs(44612),
-       as = qs(41048);
-     class Ys extends((0, Ps.e)(as.b)) {}(0, Ps.h)(as.b, Ys);
-     var bs = qs(40318);
-     class gs extends((0, Ps.e)(bs.i)) {}(0, Ps.h)(bs.i, gs);
-     var vs = qs(40888);
-     class Fs extends((0, Ps.e)(vs.c)) {}(0, Ps.h)(vs.c, Fs);
-     var zs = qs(40341),
-       Xs = qs(43793),
-       ds = qs(40335);
-     class os extends((0, Ps.e)(ds.i)) {
+     var ks = ts(44663),
+       os = ts(41090);
+     class Es extends((0, ks.e)(os.b)) {}(0, ks.h)(os.b, Es);
+     var Ps = ts(40378);
+     class Os extends((0, ks.e)(Ps.f)) {}(0, ks.h)(Ps.f, Os);
+     var zs = ts(40915);
+     class hs extends((0, ks.e)(zs.e)) {}(0, ks.h)(zs.e, hs);
+     var ps = ts(40400),
+       xs = ts(43819),
+       Ds = ts(40393);
+     class qs extends((0, ks.e)(Ds.g)) {
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(ss, Ms, qs), (0, zs.h)(ss)
+         super(ss, Cs, ts), (0, ps.g)(ss)
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, zs.i)(this._material), super.dispose(ss)
+         (0, ps.k)(this._material), super.dispose(ss)
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, Ps.h)(ds.i, os), (0, ds.k)({
-       disableUnusedSpecularTerm: Ps.c,
+     }(0, ks.h)(Ds.g, qs), (0, Ds.k)({
+       disableUnusedSpecularTerm: ks.d,
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L38` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L32) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L38)

```diff
-     var Bs = qs(41795);
-     class Os extends((0, Ps.e)(Bs.g)) {}(0, Ps.h)(Bs.g, Os);
-     var is = qs(41895),
-       Ds = qs(40202),
-       ts = qs(41174),
-       Gs = qs(40333);
-     class Zs extends((0, Ps.e)(is.b)) {}(0, Ps.h)(is.b, Zs);
+     var fs = ts(41877);
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L40-L41` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L34-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L40-L41)

```diff
-     class Qs extends((0, Ps.e)(ts.k)) {}(0, Ps.h)(ts.k, Qs);
-     class Ws extends((0, Ps.e)(Gs.e)) {}(0, Ps.h)(Gs.e, Ws)
+     var Ts = ts(41988),
+       Ms = ts(40285),
+       ws = ts(41232),
+       Xs = ts(40386);
+     class As extends((0, ks.e)(Ts.d)) {}(0, ks.h)(Ts.d, As);
+     class Ss extends((0, ks.e)(Ms.d)) {}(0, ks.h)(Ms.d, Ss);
+     class us extends((0, ks.e)(ws.p)) {}(0, ks.h)(ws.p, us);
+     class ns extends((0, ks.e)(Xs.b)) {}(0, ks.h)(Xs.b, ns)
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   56464: (ss, Ms, qs) => {
+   56450: (ss, Cs, ts) => {
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L52` → after: `L49-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L56) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L52)

```diff
-     var Ps = qs(56469),
-       as = (qs(43505), qs(44601), qs(44018), qs(56475)),
-       Ys = qs(40192),
-       bs = qs(40063),
+     var ks = ts(56459),
+       os = (ts(43558), ts(44649), ts(44041), ts(56469)),
+       Es = ts(40275),
+       Ps = ts(40163),
+       Os = ts(56476),
+       zs = ts(56485),
+       hs = ts(40328),
+       ps = (ts(44663), ts(56497)),
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L54-L61` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L58-L61) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L54-L61)

```diff
-       vs = qs(56493),
-       Fs = qs(40260),
-       zs = (qs(44612), qs(56509)),
-       Xs = qs(56501),
-       ds = qs(41822),
-       os = qs(56516),
-       Bs = qs(43379),
-       Os = qs(41813);
+       Ds = ts(41915),
+       qs = ts(56500),
+       fs = ts(43442),
+       Hs = ts(41899);
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       ts = Os.t,
+       ws = Hs.x,
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L71` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L71) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L71)

```diff
-       }, ((as, Ys) => `(${((ss,Ms,qs)=>0===Ms?`${ss} < 1`:Ms===qs-1?`${ss} >= ${Ms}`:`${ss} == ${Ms}`)(ss,Ys,Ms)} ? ${qs(Ys)} : ${Ps})`)).join("\n\t\t+ "),
-       Us = (ss, Ms, qs) => `vec4 ${ss}(int i) {\n\treturn ${Zs("i",qs,(ss=>`gpuParticleSystem[${Ms+ss}]`),"vec4(0.0)")};\n}\n`,
-       Qs = `\n${Us("colorPositionsAt",Gs(ts.colorPositions),Os.c/4)}\n${Us("color1At",Gs(ts.color1),Os.c)}\n${Us("color2At",Gs(ts.color2),Os.c)}\n${Us("velocityAt",Gs(ts.WJ),Os.c)}\n${Us("remapStopAt",Gs(ts.remap),Os.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Zs("j",4,(s … [truncated]
-       Ws = (ss, Ms, qs, Ps) => ss ? `${qs}(${Ps})` : `gpuParticleSystem[${Ms} + ${Ps}]`,
+       }, ((os, Es) => `(${((ss,Cs,ts)=>0===Cs?`${ss} < 1`:Cs===ts-1?`${ss} >= ${Cs}`:`${ss} == ${Cs}`)(ss,Es,Cs)} ? ${ts(Es)} : ${ks})`)).join("\n\t\t+ "),
+       Ss = (ss, Cs, ts) => `vec4 ${ss}(int i) {\n\treturn ${As("i",ts,(ss=>`gpuParticleSystem[${Cs+ss}]`),"vec4(0.0)")};\n}\n`,
+       us = `\n${Ss("colorPositionsAt",Xs(ws.colorPositions),Hs.c/4)}\n${Ss("color1At",Xs(ws.color1),Hs.c)}\n${Ss("color2At",Xs(ws.color2),Hs.c)}\n${Ss("velocityAt",Xs(ws.WT),Hs.c)}\n${Ss("remapStopAt",Xs(ws.remap),Hs.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${As("j",4,(s … [truncated]
+       ns = (ss, Cs, ts, ks) => ss ? `${ts}(${ks})` : `gpuParticleSystem[${Cs} + ${ks}]`,
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L73)

```diff
-       cs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Os.c}\n#define COLOR_POSITIONS ${Gs(ts.colorPositions)}\n#define COLOR1 ${Gs(ts.color1)}\n#define COLOR2 ${Gs(ts.color2)}\n#define VELOCITY ${Gs(ts.WJ)}\n#define R … [truncated]
+       ls = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Hs.c}\n#define COLOR_POSITIONS ${Xs(ws.colorPositions)}\n#define COLOR1 ${Xs(ws.color1)}\n#define COLOR2 ${Xs(ws.color2)}\n#define VELOCITY ${Xs(ws.WT)}\n#define R … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     Bs.e.ShadersStore[`${is}VertexShader`] = cs(!1), Bs.e.ShadersStore[`${is}PixelShader`] = Ss, Bs.e.ShadersStore[`${Ds}VertexShader`] = cs(!0), Bs.e.ShadersStore[`${Ds}PixelShader`] = Ss;
+     fs.e.ShadersStore[`${Ts}VertexShader`] = ls(!1), fs.e.ShadersStore[`${Ts}PixelShader`] = Vs, fs.e.ShadersStore[`${Ms}VertexShader`] = ls(!0), fs.e.ShadersStore[`${Ms}PixelShader`] = Vs;
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L77-L80` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L77-L80) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L77-L80)

```diff
-       Hs = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
-     var Ks = qs(41806),
-       ns = qs(56519);
-     class Is extends Ks.d {
+       as = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
+     var Fs = ts(41890),
+       Bs = ts(56502);
+     class bs extends Fs.e {
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(ss, Ms, qs), this.renderer = qs, this.mO = Ps, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Os.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(ss, Cs, ts), this.renderer = ts, this.fT = ks, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Hs.q), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L87)

```diff
-           const as = this.ring.recordBits;
+           const os = this.ring.recordBits;
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const ss = Math.floor(Ys / Os.n),
-               qs = Math.min(Ms, (ss + 1) * Os.n);
-             Ps.texSubImage2D(Ps.TEXTURE_2D, 0, Ys % Os.n * 4, ss, 4 * (qs - Ys), 1, Ps.RGBA_INTEGER, Ps.UNSIGNED_INT, as, Ys * Os.e), Ys = qs
+             const ss = Math.floor(Es / Hs.o),
+               ts = Math.min(Cs, (ss + 1) * Hs.o);
+             ks.texSubImage2D(ks.TEXTURE_2D, 0, Es % Hs.o * 4, ss, 4 * (ts - Es), 1, ks.RGBA_INTEGER, ks.UNSIGNED_INT, os, Es * Hs.e), Es = ts
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L95-L96) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L95-L96)

```diff
-         const as = Ps.hB();
-         this.engine = as;
+         const os = ks.zH();
+         this.engine = os;
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           bs = Math.min(Ys, Os.n);
-         this.records = as.createRawTexture(null, 4 * bs, Math.ceil(Ys / bs), zs.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, zs.b.TEXTURE_NEAREST_SAMPLINGMODE, null, zs.b.TEXTURETYPE_UNSIGNED_INTEGER)
+           Ps = Math.min(Es, Hs.o);
+         this.records = os.createRawTexture(null, 4 * Ps, Math.ceil(Es / Ps), ps.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, ps.c.TEXTURE_NEAREST_SAMPLINGMODE, null, ps.c.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.mO.getAnimationRatio() || 1;
-         const Ms = this.mO.getFrameId();
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.fT.getAnimationRatio() || 1;
+         const Cs = this.fT.getFrameId();
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117)

```diff
-         (0, ns.i)(this, this.uniforms, this.uniformBits, ss);
-         for (const qs of Os.s) this.uniforms[qs] = this.uniformBits[qs];
+         (0, Bs.g)(this, this.uniforms, this.uniformBits, ss);
+         for (const ts of Hs.u) this.uniforms[ts] = this.uniformBits[ts];
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, ns.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Ms = this.ramp) || void 0 === Ms || Ms.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Xs.c.CreateRGBATexture(this.rampTexels.texels, Os.k, … [truncated]
+         (0, Bs.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Cs = this.ramp) || void 0 === Cs || Cs.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = xs.d.CreateRGBATexture(this.rampTexels.texels, Hs.k, … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.mO = ss, this.reportFailure = Ms, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = is, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.fT = ss, this.reportFailure = Cs, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ts, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === Ps && null !== qs ? (console.warn(`GPU particles link their fallback here: ${qs}`), this.reportFailure(qs, !0)) : null !== Ps && this.fail(Ps === ks ? ks : null !== qs && void 0 !== qs ? qs : Ps)
+         null === ks && null !== ts ? (console.warn(`GPU particles link their fallback here: ${ts}`), this.reportFailure(ts, !0)) : null !== ks && this.fail(ks === cs ? cs : null !== ts && void 0 !== ts ? ts : ks)
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const qs = Os.n * this.engine.getCaps().maxTextureSize;
-         Ms > qs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${qs} particles, not ${Ms}: its records texture's limit`);
-         const Ps = new Is(ss, Math.min(Ms, qs), this, this.mO);
-         return this.mO.addParticleSystem(Ps), Ps
+         const ts = Hs.o * this.engine.getCaps().maxTextureSize;
+         Cs > ts && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${ts} particles, not ${Cs}: its records texture's limit`);
+         const ks = new bs(ss, Math.min(Cs, ts), this, this.fT);
+         return this.fT.addParticleSystem(ks), ks
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const Ps of (0, ds.m)(ss.blendMode))
+         for (const ks of (0, Ds.l)(ss.blendMode))
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.mO._toBeDisposed.push(ss)
+         this.fT._toBeDisposed.push(ss)
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.mO.removeParticleSystem(ss), ss.releaseGl()
+         this.fT.removeParticleSystem(ss), ss.releaseGl()
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158-L159` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L158-L159) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L158-L159)

```diff
-           mO: Ps,
-           frame: as
+           fT: ks,
+           frame: os
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L161)

```diff
-         ss.prepareDraw(this.warnOnce), ss.drawOffset(as, 0), as[3] = ss.drawTime();
+         ss.prepareDraw(this.warnOnce), ss.drawOffset(os, 0), os[3] = ss.drawTime();
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           gs = null !== (Ms = ss.ramp) && void 0 !== Ms ? Ms : this.whiteRamp;
+           Os = null !== (Cs = ss.ramp) && void 0 !== Cs ? Cs : this.whiteRamp;
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const vs of (0, ds.m)(ss.blendMode)) {
+         for (const zs of (0, Ds.l)(ss.blendMode)) {
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           qs.enableEffect(Ms), Ms.setTexture("gpuParticleTexture", ss.texture.mirror), Ms.setTexture("gpuParticleRampTexture", gs), Ms._bindTexture("gpuParticleRecords", ss.records), Ms.setMatrix("gpuParticleView", Ps.getViewMatrix()), Ms.setMatrix("gpuParticleProjection", Ps.get … [truncated]
+           ts.enableEffect(Cs), Cs.setTexture("gpuParticleTexture", ss.texture.mirror), Cs.setTexture("gpuParticleRampTexture", Os), Cs._bindTexture("gpuParticleRecords", ss.records), Cs.setMatrix("gpuParticleView", ks.getViewMatrix()), Cs.setMatrix("gpuParticleProjection", ks.get … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return qs.setAlphaMode(zs.b.ALPHA_DISABLE), bs
+         return ts.setAlphaMode(ps.c.ALPHA_DISABLE), Ps
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L185)

```diff
-           for (const [Ps, as] of [
+           for (const [ks, os] of [
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L189-L190` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L189-L190) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L189-L190)

```diff
-             const Ms = as && !ss.getShaderParameter(as, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(as) : null;
-             if (Ms) return `${Ps} ${Ms}`
+             const Cs = os && !ss.getShaderParameter(os, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(os) : null;
+             if (Cs) return `${ks} ${Cs}`
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L202)

```diff
-         return this.engine.createEffect(ss, [], ps, Hs, Ms, void 0, void 0, ((Ms, qs) => {
+         return this.engine.createEffect(ss, [], Gs, as, Cs, void 0, void 0, ((Cs, ts) => {
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           ss === this.shader && this.programFailed(null !== (Ps = this.gl()) && void 0 !== Ps && Ps.isContextLost() ? ks : function(ss) {
+           ss === this.shader && this.programFailed(null !== (ks = this.gl()) && void 0 !== ks && ks.isContextLost() ? cs : function(ss) {
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L216)

```diff
-           for (const ss of this.mO.DH.slice()) ss instanceof Is && ss.disposeOnStop && ss.dispose()
+           for (const ss of this.fT.zK.slice()) ss instanceof bs && ss.disposeOnStop && ss.dispose()
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var Ls = qs(43349);
-     class Ts extends Ls.b {
+     var Rs = ts(43406);
+     class Ls extends Rs.d {
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var fs = qs(43739),
-       Rs = qs(44585),
-       ys = qs(43473),
-       Cs = qs(43705),
-       es = qs(43696),
-       hs = qs(43624),
-       Ns = qs(44650),
-       us = qs(40529),
-       Vs = qs(56527),
-       ws = qs(56536),
-       rs = qs(56544),
-       ms = qs(43646),
-       sM = qs(4558),
-       MM = qs(40405),
-       qM = qs(43849),
-       PM = qs(40485),
- ... (1 more removed lines; see GitHub link above)
+     var ys = ts(43773),
+       Ws = ts(44637),
+       is = ts(43538),
+       rs = ts(43734),
+       Zs = ts(43729),
+       Qs = ts(43675),
+       Is = ts(44699),
+       Ys = ts(40574),
+       ds = ts(56509),
+       es = ts(56514),
+       Ns = ts(56523),
+       ms = ts(43692),
+       sC = ts(4640),
+       CC = ts(40460),
+       tC = ts(43863),
+       kC = ts(40531),
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254)

```diff
-       if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[aM.h] || !ss.isReady()) return !0;
-       const Ms = ss.iH;
+       if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[oC.g] || !ss.isReady()) return !0;
+       const Cs = ss.sK;
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258-L259` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L258-L259) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L258-L259)

```diff
-           as = Ps.rB();
-         if (!as || !as.isReadyForSubMesh(ss, Ps, !1)) return !0
+           os = ks.qH();
+         if (!os || !os.isReadyForSubMesh(ss, ks, !1)) return !0
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.Wd = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Ms.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.mD = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Cs.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           Wd: Ps
-         } = this, as = null === (Ms = Ps.uE) || void 0 === Ms ? void 0 : Ms.visibility;
-         if (!as || !ss || Ps.OX.dO) return !1;
-         if (!(Ps.ZX.CFs[0] >= PM.d)) return !1;
+           mD: ks
+         } = this, os = null === (Cs = ks.uB) || void 0 === Cs ? void 0 : Cs.visibility;
+         if (!os || !ss || ks.CD.aH) return !1;
+         if (!(ks.OD.zps[0] >= kC.h)) return !1;
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const bs = Ps.Cd,
+         const Ps = ks.Hq,
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return vs[0] = gs.x + bs[0], vs[1] = gs.y + bs[1], vs[2] = gs.z + bs[2], !!as.eyeClear(vs[0], vs[1], vs[2], ss.minZ, Ys, Ps.ZX) && (this.vis = as, this.passable.clear(), this.count = 0, !0)
+         return zs[0] = Os.x + Ps[0], zs[1] = Os.y + Ps[1], zs[2] = Os.z + Ps[2], !!os.eyeClear(zs[0], zs[1], zs[2], ss.minZ, Es, ks.OD) && (this.vis = os, this.passable.clear(), this.count = 0, !0)
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L301)

```diff
-           meshes: as,
+           meshes: os,
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           ZX: gs
-         } = this.Wd, [vs, Fs] = gs.CFs, zs = null !== qs && qs.update(Ps[0], Ps[1], Ps[2], gs.gX, vs, Fs, this.passable);
+           OD: Os
+         } = this.mD, [zs, hs] = Os.zps, ps = null !== ts && ts.update(ks[0], ks[1], ks[2], Os.Qx, zs, hs, this.passable);
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L309)

```diff
-           const Ps = as[ds];
+           const ks = os[Ds];
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           ms.e.prototype.push.call(ss, Ps)
+           ms.d.prototype.push.call(ss, ks)
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L319)

```diff
-         as.fill(null, 0, Ys), this.count = 0, this.vis = null, this.culled = Xs
+         os.fill(null, 0, Es), this.count = 0, this.vis = null, this.culled = xs
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var gM = qs(40477),
-       vM = qs(40416),
-       FM = qs(43825),
-       zM = qs(56547),
-       XM = qs(43834),
-       dM = qs(43753);
+     var OC = ts(40514),
+       zC = ts(40471),
+       hC = ts(43845),
+       pC = ts(56526),
+       xC = ts(43852),
+       DC = ts(43787);
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!Ms || !0 !== Ms[MM.p]) return;
-       const qs = Ms[MM.t],
+       if (!Cs || !0 !== Cs[CC.q]) return;
+       const ts = Cs[CC.w],
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L345-L346)

```diff
-       const as = qs.entries.indexOf(ss);
-       as >= 0 && (Ps[as] = 0)
+       const os = ts.entries.indexOf(ss);
+       os >= 0 && (ks[os] = 0)
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const Ms = ss.iH;
+       const Cs = ss.sK;
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const ss = Ms[qs].rB();
+         const ss = Cs[ts].qH();
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const ss = Ms[qs].rB();
+         const ss = Cs[ts].qH();
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof qs) throw new Error(`terrainDrawState: Babylon has no ${Ms} to hook`);
+       if ("function" !== typeof ts) throw new Error(`terrainDrawState: Babylon has no ${Cs} to hook`);
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L370-L371)

```diff
-     function UM(ss, Ms, qs, Ps, as) {
-       const Ys = qs.ZX.gX,
+     function uC(ss, Cs, ts, ks, os) {
+       const Es = ts.OD.Qx,
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         Fs = new gM.c(Ys, ss.hB());
+         hs = new OC.d(Es, ss.zH());
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (GM.has(ss) || (GM.add(ss), ss.onContextLostObservable.add(JM), ss.eB.add(JM)), tM) return;
+         if (AC.has(ss) || (AC.add(ss), ss.onContextLostObservable.add(TC), ss.OH.add(TC)), XC) return;
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L379)

```diff
-         const Ms = zM.c.prototype,
+         const Cs = pC.e.prototype,
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L386-L387)

```diff
-         const Ps = ZM(dM.c.prototype, "_syncParentEnabledState");
-         Object.assign(dM.c.prototype, {
+         const ks = SC(DC.e.prototype, "_syncParentEnabledState");
+         Object.assign(DC.e.prototype, {
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L394` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L394) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L394)

```diff
-         const as = ZM(XM.c.prototype, "resetDrawCache");
-         XM.c.prototype.resetDrawCache = function(ss, Ms) {
-           as.call(this, ss, Ms), iM(this.getMesh())
+         const os = SC(xC.d.prototype, "resetDrawCache");
+         xC.d.prototype.resetDrawCache = function(ss, Cs) {
+           os.call(this, ss, Cs), MC(this.getMesh())
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const Ys = FM.b.prototype,
+         const Es = hC.e.prototype,
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(ss.hB());
+       }(ss.zH());
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             qs = ss.rFs[0],
-             Ps = ss.rFs[1];
+             ts = ss.Mps[0],
+             ks = ss.Mps[1];
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L438-L439` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L438-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L438-L439)

```diff
-           const as = Ms.blocks,
-             Ys = vs.vX(ss.activeCamera),
+           const os = Cs.blocks,
+             Es = zs.Jx(ss.activeCamera),
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const Ms = ss.hB().currentRenderPassId;
+             const Cs = ss.zH().currentRenderPassId;
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L447)

```diff
-           as.length > 0 && function(ss, Ms) {
+           os.length > 0 && function(ss, Cs) {
```

#### 73. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L450-L451) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L450-L451)

```diff
-                 as = Ps.normal;
-               Ms[4 * qs] = as.x, Ms[4 * qs + 1] = as.y, Ms[4 * qs + 2] = as.z, Ms[4 * qs + 3] = Ps.d
+                 os = ks.normal;
+               Cs[4 * ts] = os.x, Cs[4 * ts + 1] = os.y, Cs[4 * ts + 2] = os.z, Cs[4 * ts + 3] = ks.d
```

#### 74. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L457-L459` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L457-L459) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L457-L459)

```diff
-           for (let ss = 0; ss < as.length; ss++) {
-             const Ms = as[ss];
-             if (!qM.b.IsInFrustum(Ms.rFs, Ps)) continue;
+           for (let ss = 0; ss < os.length; ss++) {
+             const Cs = os[ss];
+             if (!tC.c.IsInFrustum(Cs.Mps, ks)) continue;
```

#### 75. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L464)

```diff
-                 as = Ms._noaTerrain;
+                 os = Cs._noaTerrain;
```

#### 76. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (bs && Ps[Ms] === Fs) os && 1 === as[Ms] && YM(ds) && 0, vs.see(ds, 1 === as[Ms] ? Xs : -1);
+                 if (Ps && ks[Cs] === hs) qs && 1 === os[Cs] && EC(Ds) && 0, zs.see(Ds, 1 === os[Cs] ? xs : -1);
```

#### 77. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472-L473` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L472-L473) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L472-L473)

```diff
-                   const ss = !0 === ds.metadata[vM.j];
-                   as[Ms] = ss ? 1 : 0;
+                   const ss = !0 === Ds.metadata[zC.m];
+                   os[Cs] = ss ? 1 : 0;
```

#### 78. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else Ys ? Zs(ds, Xs, !0 === ds.metadata[vM.j]) : ms.e.prototype.push.call(qs, ds)
+                 } else Es ? As(Ds, xs, !0 === Ds.metadata[zC.m]) : ms.d.prototype.push.call(ts, Ds)
```

#### 79. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const Ys = Ms.wFs;
+         const Es = Cs.Tps;
```

#### 80. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           Ms.isEnabled() && ms.e.prototype.push.call(Ps, Ms)
+           Cs.isEnabled() && ms.d.prototype.push.call(ks, Cs)
```

#### 81. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L488)

```diff
-         return as(Ps, qs), Ps
+         return os(ks, ts), ks
```

#### 82. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L492` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L492) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L492)

```diff
-         jFs: () => vs.culled,
-         Vbs: (ss, Ms) => {
-           const as = Math.floor(Ms[0] / Ys),
+         wps: () => zs.culled,
+         zOs: (ss, Cs) => {
+           const os = Math.floor(Cs[0] / Es),
```

#### 83. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             Fs = `${as}|${gs}|${vs}`;
+             hs = `${os}|${Os}|${zs}`;
```

#### 84. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             qs.Tas([as * Ys - 1, gs * Ys - 1, vs * Ys - 1], null, ss), zs = Object.assign(Ps(ss, Ys + 2), {
-               mFs: Fs,
-               szs: 0,
+             ts.EEs([os * Es - 1, Os * Es - 1, zs * Es - 1], null, ss), ps = Object.assign(ks(ss, Es + 2), {
+               Xps: hs,
+               Aps: 0,
```

#### 85. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), Gs(zs), os[zs._noaSlot] = (0, sM.l)(as, gs, vs), Bs[3 * zs._noaSlot] = as, Bs[3 * zs._noaSlot + 1] = gs, Bs[3 * zs._noaSlot + 2] = vs, bs.set(Fs, zs)
+             }), Xs(ps), qs[ps._noaSlot] = (0, sC.j)(os, Os, zs), fs[3 * ps._noaSlot] = os, fs[3 * ps._noaSlot + 1] = Os, fs[3 * ps._noaSlot + 2] = zs, Ps.set(hs, ps)
```

#### 86. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           zs.szs++, ss.metadata[MM.x] = zs
+           ps.Aps++, ss.metadata[CC.y] = ps
```

#### 87. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511)

```diff
-         tV: ss => {
-           const Ms = ss.metadata[MM.x];
-           Ms && (Ms.szs--, Ms.szs <= 0 && (bs.delete(Ms.mFs), is.push(Ms._noaSlot)), ss.metadata[MM.x] = null)
+         lN: ss => {
+           const Cs = ss.metadata[CC.y];
+           Cs && (Cs.Aps--, Cs.Aps <= 0 && (Ps.delete(Cs.Xps), Ts.push(Cs._noaSlot)), ss.metadata[CC.y] = null)
```

#### 88. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         VFs: (ss, Ms) => {
+         Hps: (ss, Cs) => {
```

#### 89. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L515)

```diff
-             Ps = Ms.metadata[MM.x];
+             ks = Cs.metadata[CC.y];
```

#### 90. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L521-L522) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L521-L522)

```diff
-             as = Ps.indexOf(Ms);
-           if (as < 0) return;
+             os = ks.indexOf(Cs);
+           if (os < 0) return;
```

#### 91. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L527)

```diff
-           Ps[as] = Ps[vs], Ys[as] = Ys[vs], bs[as] = bs[vs], gs[as] = gs[vs], Ps.pop(), Ys.pop(), bs.pop(), gs.pop()
+           ks[os] = ks[zs], Es[os] = Es[zs], Ps[os] = Ps[zs], Os[os] = Os[zs], ks.pop(), Es.pop(), Ps.pop(), Os.pop()
```

#### 92. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         oPs: ss => {
+         Fks: ss => {
```

#### 93. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             Ms.yFs.Mzs(ss), Ms.RFs.Mzs(ss);
-             for (const qs of Ms.rFs) qs.Mzs(ss);
+             Cs.Pps.Sps(ss), Cs.Eps.Sps(ss);
+             for (const ts of Cs.Mps) ts.Sps(ss);
```

#### 94. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L545)

```diff
-         as = ss[Ms + 1],
+         os = ss[Cs + 1],
```

#### 95. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(ss * (ss >= 0 ? bs : Ps) + Ms * (Ms >= 0 ? gs : as) + zs * (zs >= 0 ? vs : Ys) + qs[Fs + 3] >= 0)) return !1
+         if (!(ss * (ss >= 0 ? Ps : ks) + Cs * (Cs >= 0 ? Os : os) + ps * (ps >= 0 ? zs : Es) + ts[hs + 3] >= 0)) return !1
```

#### 96. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var EM = qs(40813);
+     var lC = ts(40847);
```

#### 97. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L565` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L565) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L565)

```diff
-         var qs = ss.mO;
-         qs.Ebs(new rs.d(qs));
-         var Ps = new Vs.d(vs);
-         qs.Pzs = Ps, Ps.blocks = [];
-         var as, Ys = {},
+         var ts = ss.fT;
+         ts.WPs(new Ns.d(ts));
+         var ks = new ds.c(zs);
+         ts.vps = ks, ks.blocks = [];
+         var os, Es = {},
```

#### 98. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = gs, this.jFs = () => as.jFs(), this.oPs = ss => {
-           zs(Ps, ss), as.oPs(ss)
-         }, this.Vbs = (Ms, qs, bs) => {
+         this.textPlanes = Os, this.wps = () => os.wps(), this.Fks = ss => {
+           ps(ks, ss), os.Fks(ss)
+         }, this.zOs = (Cs, ts, Ps) => {
```

#### 99. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!Ms.metadata[MM.t] && !Ms.metadata[MM.m]) {
+           if (!Cs.metadata[CC.w] && !Cs.metadata[CC.n]) {
```

#### 100. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L573)

```diff
-               var vs = Ps.wFs;
+               var zs = ks.Tps;
```

#### 101. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var zs = Ms.mw().Yzs;
-                 Ms.metadata[MM.J] = zs.center.length() + zs.radius, Ms.NB = !0
+                 var ps = Cs.P_().Vps;
+                 Cs.metadata[CC.G] = ps.center.length() + ps.radius, Cs.hH = !0
```

#### 102. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return vs.push(Ms), Ms.metadata[MM.h] = vs, void(Ms.metadata[MM.m] = !0)
+               return zs.push(Cs), Cs.metadata[CC.h] = zs, void(Cs.metadata[CC.n] = !0)
```

#### 103. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               ss.Wd.Tas(Ds, null, ts), is = Xs(ts, Fs), Ps.blocks.push(is), Ys[Os] = is, is.mFs = Os
+               ss.mD.EEs(Ms, null, ws), Ts = xs(ws, hs), ks.blocks.push(Ts), Es[Hs] = Ts, Ts.Xps = Hs
```

#### 104. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             as.Vbs(Ms, bs), as.VFs(is, Ms), is.szs = (is.szs || 0) + 1, Ms.metadata[MM.t] = is, Ms.metadata[MM.p] = !0, Ms.NB = !0
+             os.zOs(Cs, Ps), os.Hps(Ts, Cs), Ts.Aps = (Ts.Aps || 0) + 1, Cs.metadata[CC.w] = Ts, Cs.metadata[CC.q] = !0, Cs.hH = !0
```

#### 105. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.tV = ss => {
+         }, this.lN = ss => {
```

#### 106. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597)

```diff
-             ss.metadata[MM.m] && ((0, sM.n)(ss.metadata[MM.h], ss), ss.metadata[MM.m] = !1), ss.metadata[MM.h] === gs && (ss.NB = !1), ss.metadata[MM.h] = void 0, ss.metadata[MM.J] = void 0;
-             var Ms = ss.metadata[MM.t];
-             Ms && Ms.entries && (ss.metadata[MM.p] && as.removeEntry(Ms, ss), Ms.szs--, Ms.szs <= 0 && (delete Ys[Ms.mFs], (0, sM.n)(Ps.blocks, Ms))), as.tV(ss), ss.metadata[MM.t] = null, ss.metadata[MM.p] = !1
+             ss.metadata[CC.n] && ((0, sC.p)(ss.metadata[CC.h], ss), ss.metadata[CC.n] = !1), ss.metadata[CC.h] === Os && (ss.hH = !1), ss.metadata[CC.h] = void 0, ss.metadata[CC.G] = void 0;
+             var Cs = ss.metadata[CC.w];
+             Cs && Cs.entries && (ss.metadata[CC.q] && os.removeEntry(Cs, ss), Cs.Aps--, Cs.Aps <= 0 && (delete Es[Cs.Xps], (0, sC.p)(ks.blocks, Cs))), os.lN(ss), ss.metadata[CC.w] = null, ss.metadata[CC.q] = !1
```

#### 107. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.Nqs = function(ss) {
+         }, this.pks = function(ss) {
```

#### 108. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L601-L604` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604)

```diff
-           if (ss.metadata[MM.t]) {
-             if (ss.metadata[MM.p] === Ms) return;
-             var qs = ss.metadata[MM.t];
-             qs && qs.entries && (Ms ? as.VFs(qs, ss) : as.removeEntry(qs, ss)), ss.metadata[MM.p] = Ms
+           if (ss.metadata[CC.w]) {
+             if (ss.metadata[CC.q] === Cs) return;
+             var ts = ss.metadata[CC.w];
+             ts && ts.entries && (Cs ? os.Hps(ts, ss) : os.removeEntry(ts, ss)), ss.metadata[CC.q] = Cs
```

#### 109. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L606-L608)

```diff
-             if (ss.metadata[MM.m] === Ms) return;
-             var Ys = ss.metadata[MM.h] || Ps.wFs;
-             Ms ? Ys.push(ss) : (0, sM.n)(Ys, ss), ss.metadata[MM.m] = Ms
+             if (ss.metadata[CC.n] === Cs) return;
+             var Es = ss.metadata[CC.h] || ks.Tps;
+             Cs ? Es.push(ss) : (0, sC.p)(Es, ss), ss.metadata[CC.n] = Cs
```

#### 110. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           Fs = Ms * ss.Wd.ZX.gX,
+           hs = Cs * ss.mD.OD.Qx,
```

#### 111. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               ss.yFs.Mzs(Ms), ss.RFs.Mzs(Ms), ss.rFs.forEach((ss => ss.Mzs(Ms))), ss.blocks && zs(ss, Ms)
+               ss.Pps.Sps(Cs), ss.Eps.Sps(Cs), ss.Mps.forEach((ss => ss.Sps(Cs))), ss.blocks && ps(ss, Cs)
```

#### 112. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L621` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L621) · [Before (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L621)

```diff
-             var qs = new bs.uB(ss[0], ss[1], ss[2]),
-               Ps = new bs.uB(ss[0] + Ms, ss[1] + Ms, ss[2] + Ms);
-             return new ws.b(qs, Ps, void 0, void 0, void 0, vs)
+             var ts = new Ps.pH(ss[0], ss[1], ss[2]),
+               ks = new Ps.pH(ss[0] + Cs, ss[1] + Cs, ss[2] + Cs);
+             return new es.e(ts, ks, void 0, void 0, void 0, zs)
```

#### 113. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         as = UM(qs, Ps, ss.Wd, Xs, ((ss, Ms) => {
+         os = uC(ts, ks, ss.mD, xs, ((ss, Cs) => {
```

#### 114. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             Ps.isEnabled(!1) && ((0, EM.c)(Ps, Ms) && ms.e.prototype.push.call(ss, Ps))
+             ks.isEnabled(!1) && ((0, lC.e)(ks, Cs) && ms.d.prototype.push.call(ss, ks))
```

#### 115. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636-L637` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L636-L637) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L636-L637)

```diff
-         cMs: Ps,
-         fov: as,
+         bCs: ks,
+         fov: os,
```

#### 116. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = ss.model.EMs, gs = ss.dzs;
-       gs.position.BPs(Ms[0], Ms[1], Ms[2]), gs.rotation.BPs(qs[0], qs[1], qs[2]);
+       } = ss.model.BCs, Os = ss.gps;
+       Os.position.Bks(Cs[0], Cs[1], Cs[2]), Os.rotation.Bks(ts[0], ts[1], ts[2]);
```

#### 117. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       vs.position.BPs(Ps[0], Ps[1], Ps[2]), vs.fov = as, vs.minZ = Ys, vs.maxZ = bs
+       zs.position.Bks(ks[0], ks[1], ks[2]), zs.fov = os, zs.minZ = Es, zs.maxZ = Ps
```

#### 118. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const Ms = ss.hB(),
+       const Cs = ss.zH(),
```

#### 119. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650-L657` → after: `L650-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L650-L657) · [Before (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L650-L657)

```diff
-       if (!Ps || qs.tO < 2 || Ms.wbs || Ps.getParameter(Ps.DEPTH_BITS) < 24) return !1;
-       const as = ss._renderingManager,
-         Ys = as.getRenderingGroup(-1),
-         bs = as.getRenderingGroup(0),
-         gs = Cs.e.prototype.render;
-       return Ys.render = function(ss, Ms, qs, Ps, as, Ys, vs, Fs, zs) {
-         (ss || bs._empty) && gs.call(this, ss, Ms, qs, Ps, as, Ys, vs, Fs, zs)
-       }, bs.render = function(ss, qs, as, bs) {
+       if (!ks || ts.LH < 2 || Cs.hOs || ks.getParameter(ks.DEPTH_BITS) < 24) return !1;
+       const os = ss._renderingManager,
+         Es = os.getRenderingGroup(-1),
+         Ps = os.getRenderingGroup(0),
+         Os = rs.d.prototype.render;
+       return Es.render = function(ss, Cs, ts, ks, os, Es, zs, hs, ps) {
+         (ss || Ps._empty) && Os.call(this, ss, Cs, ts, ks, os, Es, zs, hs, ps)
+       }, Ps.render = function(ss, ts, os, Ps) {
```

#### 120. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         ss ? gs.call(this, ss, qs, as, bs, vs, Fs, Xs, ds, os) : (Ms.setAlphaMode(zs.b.ALPHA_DISABLE), gs.call(this, null, !1, !1, bs, vs, Fs, Xs, !1), Ys._empty || (Ps.depthRange(1, 1), gs.call(Ys, null, qs, as, bs, vs, Fs, Xs, ds, os), Ps.depthRange(0, 1)), gs.call(this, null,  … [truncated]
+         ss ? Os.call(this, ss, ts, os, Ps, zs, hs, xs, Ds, qs) : (Cs.setAlphaMode(ps.c.ALPHA_DISABLE), Os.call(this, null, !1, !1, Ps, zs, hs, xs, !1), Es._empty || (ks.depthRange(1, 1), Os.call(Es, null, ts, os, Ps, zs, hs, xs, Ds, qs), ks.depthRange(0, 1)), Os.call(this, null,  … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L668-L670` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L670) · [Before (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L670)

```diff
-       return [Ms, us.d].map(((Ms, qs) => {
-         const Ps = new as.d("light", bs.uB.FromArray(Ms), ss);
-         return Ps.diffuse = Ys.Color3.FromArray([1, 1, 1]), Ps.specular = Ys.Color3.FromArray([1, 1, 1]), Ps.intensity = us.b[qs], Ps
+       return [Cs, Ys.h].map(((Cs, ts) => {
+         const ks = new os.d("light", Ps.pH.FromArray(Cs), ss);
+         return ks.diffuse = Es.Color3.FromArray([1, 1, 1]), ks.specular = Es.Color3.FromArray([1, 1, 1]), ks.intensity = Ys.e[ts], ks
```

#### 122. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L673)

```diff
-     class KM extends vs.c {
+     class BC extends zs.e {
```

#### 123. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = ss, this.particleTexture = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Ms ? Ms : null
+         this.heldTexture = ss, this.particleTexture = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Cs ? Cs : null
```

#### 124. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return Ms && !Ms.failed ? Ms.VV(qs, Ps) : new KM(qs, Ps, ss)
+       return Cs && !Cs.failed ? Cs.Qm(ts, ks) : new BC(ts, ks, ss)
```

#### 125. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L705` → after: `L702-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L705) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L705)

```diff
-       let as = null !== (Ps = IM.get(ss)) && void 0 !== Ps ? Ps : null;
-       return !as && ss.hB().tO >= 2 && (as = new xs(ss, (Ms => {
-         console.error(`Particle programs failed in scene ${ss.uid}: ${Ms}`)
-       })), IM.set(ss, as)), nM(ss, as, Ms, qs)
+       let os = null !== (ks = cC.get(ss)) && void 0 !== ks ? ks : null;
+       return !os && ss.zH().LH >= 2 && (os = new Ks(ss, (Cs => {
+         console.error(`Particle programs failed in scene ${ss.uid}: ${Cs}`)
+       })), cC.set(ss, os)), bC(ss, os, Cs, ts)
```

#### 126. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       rYs: function(ss, Ms) {
-         return new Ts(ss, Ms.pC, {
+       qPs: function(ss, Cs) {
+         return new Ls(ss, Cs.mI, {
```

#### 127. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       Ozs: function(ss, Ms) {
+       Wps: function(ss, Cs) {
```

#### 128. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L720-L723` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L720-L723) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L720-L723)

```diff
-           ss.mO = Ps, Ps.detachControl(), Ps.autoClear = !1, es.c.MIN_RENDERINGGROUPS = -1;
-           for (let Ys = es.c.MIN_RENDERINGGROUPS; Ys <= 1; Ys++) Ps.setRenderingOrder(Ys, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare);
-           Ps.setRenderingAutoClearDepthStencil(0, !1), ys.d.Enabled = !1, ss.Fzs = new cM(ss, Math.round(Ms.zzs)), ss.dzs = new Rs.d("camHolder", Ps), ss.camera = new fs.d("camera", new bs.uB(0, 0, 0), Ps), ss.camera.parent = ss.dzs, SM(ss), (0, us.f)(ss, ((ss, Ms, qs) => (0, Ns. … [truncated]
-           const as = qs(Ps, Ms.Bzs);
+           ss.fT = ks, ks.detachControl(), ks.autoClear = !1, Zs.e.MIN_RENDERINGGROUPS = -1;
+           for (let Es = Zs.e.MIN_RENDERINGGROUPS; Es <= 1; Es++) ks.setRenderingOrder(Es, rs.d.PainterSortCompare, rs.d.PainterSortCompare, rs.d.PainterSortCompare);
+           ks.setRenderingAutoClearDepthStencil(0, !1), is.b.Enabled = !1, ss.Kps = new VC(ss, Math.round(Cs.Rps)), ss.gps = new Ws.c("camHolder", ks), ss.camera = new ys.b("camera", new Ps.pH(0, 0, 0), ks), ss.camera.parent = ss.gps, GC(ss), (0, Ys.l)(ss, ((ss, Cs, ts) => (0, Is. … [truncated]
+           const os = ts(ks, Cs.yps);
```

#### 129. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L725)

```diff
-             as.some((Ms => Ms === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
+             os.some((Cs => Cs === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
```

#### 130. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(ss, Ms, HM), pM(ss.mO)
+         }(ss, Cs, FC), aC(ss.fT)
```

#### 131. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       Xzs: SM,
+       Lps: GC,
```

#### 132. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731-L732` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L731-L732) · [Before (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L731-L732)

```diff
-         const as = ss.mO;
-         as.fogMode = 3, as.fogStart = Ms, as.fogEnd = qs, as.fogColor.set(Ps[0], Ps[1], Ps[2])
+         const os = ss.fT;
+         os.fogMode = 3, os.fogStart = Cs, os.fogEnd = ts, os.fogColor.set(ks[0], ks[1], ks[2])
```

#### 133. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       izs: function(ss, Ms, qs) {
-         return ss.engine.tO >= 2 && !ss.Dzs && (ss.Dzs = new xs(ss.mO, ss.Zzs)), nM(ss.mO, ss.Dzs, Ms, qs)
+       rps: function(ss, Cs, ts) {
+         return ss.engine.LH >= 2 && !ss.Zps && (ss.Zps = new Ks(ss.fT, ss.Qps)), bC(ss.fT, ss.Zps, Cs, ts)
```

#### 134. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       Qzs: function(ss, Ms) {
-         ss.mO.DH.forEach((qs => {
-           if (qs instanceof Is) return void qs.oPs(Ms, ss.Wd.Cd);
+       Ips: function(ss, Cs) {
+         ss.fT.zK.forEach((ts => {
+           if (ts instanceof bs) return void ts.Fks(Cs, ss.mD.Hq);
```

#### 135. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             Ps.worldOffset.x = -ss.Wd.Cd[0], Ps.worldOffset.y = -ss.Wd.Cd[1], Ps.worldOffset.z = -ss.Wd.Cd[2]
+             ks.worldOffset.x = -ss.mD.Hq[0], ks.worldOffset.y = -ss.mD.Hq[1], ks.worldOffset.z = -ss.mD.Hq[2]
```

#### 136. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const Ps = new gs.c(Ms, ss.mO, null, void 0, void 0, !1);
-         return (0, Ns.f)(Ms, qs, ss.mO, Ps), Ps
+         const ks = new Os.d(Cs, ss.fT, null, void 0, void 0, !1);
+         return (0, Is.i)(Cs, ts, ss.fT, ks), ks
```

#### 137. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       sJ: iM,
-       Uzs: function(ss, Ms) {
-         return xM.origin.uL(Ms.origin), xM.direction.uL(Ms.direction), xM.length = Ms.length, xM.epsilon = Ms.epsilon, xM.Uzs(ss, !1, void 0, !1, void 0, !0).pickedPoint
+       HT: MC,
+       Jps: function(ss, Cs) {
+         return RC.origin.UW(Cs.origin), RC.direction.UW(Cs.direction), RC.length = Cs.length, RC.epsilon = Cs.epsilon, RC.Jps(ss, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 138. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   44612: (ss, Ms, qs) => {
+   44663: (ss, Cs, ts) => {
```

#### 139. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L761)

```diff
-       c: () => Cs,
+       d: () => rs,
```

#### 140. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765-L779` → after: `L765-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L779) · [Before (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L779)

```diff
-     var Ps = qs(43793),
-       as = qs(44620),
-       Ys = qs(44655),
-       bs = qs(44622),
-       gs = qs(40862),
-       vs = qs(40868),
-       Fs = qs(40877),
-       zs = qs(40880),
-       Xs = qs(40296),
-       ds = qs(40253),
-       os = qs(40260),
-       Bs = qs(44628),
-       Os = qs(40229),
-       is = qs(40248),
-       Ds = qs(40215);
+     var ks = ts(43819),
+       os = ts(44666),
+       Es = ts(44707),
+       Ps = ts(44674),
+       Os = ts(40893),
+       zs = ts(40896),
+       hs = ts(40899),
+       ps = ts(40902),
+       xs = ts(40360),
+       Ds = ts(40323),
+       qs = ts(40328),
+       fs = ts(44678),
+       Hs = ts(40304),
+       Ts = ts(40317),
+       Ms = ts(40294);
```

#### 141. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L782-L783)

```diff
-       return Object.assign((function(ss, qs, Ps, as) {
-         return Ms(this.featureState, ss, qs, Ps, as)
+       return Object.assign((function(ss, ts, ks, os) {
+         return Cs(this.featureState, ss, ts, ks, os)
```

#### 142. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L785)

```diff
-         jz: ss
+         Kx: ss
```

#### 143. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793)

```diff
-             const Ps = (0, is.eb)(Ms),
-               as = Ps && (0, is.x)(Ps, ss.name);
+             const ks = (0, Ts.kb)(Cs),
+               os = ks && (0, Ts.z)(ks, ss.name);
```

#### 144. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L795)

```diff
-             super(Ms, ss.name, ss.priority, as ? as.defines : ss.defines(...bs), !1), this.featureState = void 0, this.featureState = qs, this._pluginManager._addPlugin(this), this._enable(!0), (0, is.y)(this._material, ss, this.featureState, this._pluginDefineNames)
+             super(Cs, ss.name, ss.priority, os ? os.defines : ss.defines(...Ps), !1), this.featureState = void 0, this.featureState = ts, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ts.D)(this._material, ss, this.featureState, this._pluginDefineNames)
```

#### 145. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L801)

```diff
-             return ss === Ds.e.GLSL || ss === Ds.e.WGSL
+             return ss === Ms.d.GLSL || ss === Ms.d.WGSL
```

#### 146. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L804-L805` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L804-L805) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L804-L805)

```diff
-         qs = (0, Os.f)(ss);
-       for (const [Ps, as] of Object.entries(Os.b)) {
+         ts = (0, Hs.i)(ss);
+       for (const [ks, os] of Object.entries(Hs.b)) {
```

#### 147. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L809)

```diff
-           Object.defineProperty(Ms.prototype, as, {
+           Object.defineProperty(Cs.prototype, os, {
```

#### 148. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L818-L821` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821) · [Before (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821)

```diff
-     class Zs extends(Gs(gs.b)) {}
-     var Us = qs(43349),
-       Qs = qs(44631),
-       Ws = qs(44635);
+     class As extends(Xs(Os.d)) {}
+     var Ss = ts(43406),
+       us = ts(44681),
+       ns = ts(44683);
```

#### 149. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L827-L828` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L827-L828) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L827-L828)

```diff
-         } = ss[0].getSize(), as = ss.map(((ss, qs) => {
-           var as;
+         } = ss[0].getSize(), os = ss.map(((ss, ts) => {
+           var os;
```

#### 150. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L832)

```diff
-             pixels: bs && bs.byteLength === Ps * Ps * Ys * 4 ? bs : null !== (as = cs.get(ss.getInternalTexture())) && void 0 !== as ? as : ss._readPixelsSync(),
+             pixels: Ps && Ps.byteLength === ks * ks * Es * 4 ? Ps : null !== (os = ls.get(ss.getInternalTexture())) && void 0 !== os ? os : ss._readPixelsSync(),
```

#### 151. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L835)

```diff
-         })), Ys = Math.min(qs.hB().getCaps().texture2DArrayMaxLayerCount, 256), gs = (0, Ws.d)(as, Ps, Ys).map((ss => {
+         })), Es = Math.min(ts.zH().getCaps().texture2DArrayMaxLayerCount, 256), Os = (0, ns.e)(os, ks, Es).map((ss => {
```

#### 152. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L838)

```diff
-             layers: as
+             layers: os
```

#### 153. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L841-L842` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L841-L842) · [Before (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L841-L842)

```diff
-             atlas: new Qs.e(Ms, Ps, Ps, as, Us.b.TEXTUREFORMAT_RGBA, qs, !0, !1, bs.e.NEAREST_NEAREST_MIPLINEAR),
-             layers: as
+             atlas: new us.c(Cs, ks, ks, os, Ss.d.TEXTUREFORMAT_RGBA, ts, !0, !1, Ps.e.NEAREST_NEAREST_MIPLINEAR),
+             layers: os
```

#### 154. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L848)

```diff
-             const qs = Ms.createRawTexture(new Uint8Array(4), 1, 1, Us.b.TEXTUREFORMAT_RGBA, !1, !1, bs.e.NEAREST_SAMPLINGMODE);
+             const ts = Cs.createRawTexture(new Uint8Array(4), 1, 1, Ss.d.TEXTUREFORMAT_RGBA, !1, !1, Ps.e.NEAREST_SAMPLINGMODE);
```

#### 155. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L850)

```diff
-           }(Ps, qs.hB()), cs.set(Ps, as[Ms].pixels))
+           }(ks, ts.zH()), ls.set(ks, os[Cs].pixels))
```

#### 156. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856)

```diff
-     var Ss = qs(40883);
-     class ps extends(Gs(vs.l)) {
+     var Vs = ts(40909);
+     class Gs extends(Xs(zs.g)) {
```

#### 157. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L861)

```diff
-               console.error(`Failed to build the texture arrays, at atlas ${Ms}`, ss)
+               console.error(`Failed to build the texture arrays, at atlas ${Cs}`, ss)
```

#### 158. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L864)

```diff
-         })), (0, Ss.l)(Ms, ss.shaderLanguage)
+         })), (0, Vs.n)(Cs, ss.shaderLanguage)
```

#### 159. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L870)

```diff
-             height: as
+             height: os
```

#### 160. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L873)

```diff
-         if (!qs.useWebGL2) return void(0, Ss.g)(this._material, qs, Ms, Ps, Math.round(as / Ps), Ys);
+         if (!ts.useWebGL2) return void(0, Vs.i)(this._material, ts, Cs, ks, Math.round(os / ks), Es);
```

#### 161. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L875-L876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L875-L876) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L875-L876)

```diff
-         const bs = await Es(this.mirrors, qs.sources, this._material.kN());
-         (0, Ss.d)(this._material, qs, bs, Ps, Ys)
+         const Ps = await vs(this.mirrors, ts.sources, this._material.JY());
+         (0, Vs.e)(this._material, ts, Ps, ks, Es)
```

#### 162. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L879-L888` → after: `L879-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888) · [Before (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888)

```diff
-     var Hs = qs(44641),
-       Ks = qs(43846),
-       ns = qs(40063),
-       Is = qs(44644),
-       ks = qs(43956),
-       xs = qs(43834),
-       Ls = qs(44585),
-       Ts = qs(40509),
-       ls = qs(44650);
-     class As extends Hs.e {
+     var as = ts(44690),
+       Fs = ts(43860),
+       Bs = ts(40163),
+       bs = ts(44692),
+       cs = ts(43967),
+       Ks = ts(43852),
+       Rs = ts(44637),
+       Ls = ts(40556),
+       gs = ts(44699);
+     class Us extends as.e {
```

#### 163. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L898-L903` → after: `L898-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L898-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L898-L903) · [Before (L898-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L898-L903)

```diff
-       Mesh: Is.e,
-       TransformNode: Ls.d,
-       hz: Hs.e,
-       VertexBuffer: Hs.i,
-       BoundingInfo: Ks.d,
-       uB: ns.uB,
+       Mesh: bs.b,
+       TransformNode: Rs.c,
+       lx: as.e,
+       VertexBuffer: as.h,
+       BoundingInfo: Fs.b,
+       pH: Bs.pH,
```

#### 164. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L905)

```diff
-       SubMesh: xs.c,
+       SubMesh: Ks.d,
```

#### 165. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L907-L909` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L907-L909) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L907-L909)

```diff
-       MirroredGeometry: ls.d,
-       meshFromArrays: ls.f,
-       plainMeshFromArrays: ls.h
+       MirroredGeometry: gs.e,
+       meshFromArrays: gs.i,
+       plainMeshFromArrays: gs.j
```

#### 166. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L911-L913` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L911-L913) · [Before (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L911-L913)

```diff
-     (0, Ts.h)(fs);
-     var Rs = qs(40341);
-     class ys extends(Gs(zs.i)) {
+     (0, Ls.f)(ys);
+     var Ws = ts(40400);
+     class is extends(Xs(ps.g)) {
```

#### 167. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L919-L921` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921) · [Before (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921)

```diff
-           const Ps = (0, is.eb)(ss);
-           Ps && (Ps.disableLighting = !0, (0, is.bb)(Ps))
-         }(0, Rs.h)(ss)
+           const ks = (0, Ts.kb)(ss);
+           ks && (ks.disableLighting = !0, (0, Ts.ib)(ks))
+         }(0, Ws.g)(ss)
```

#### 168. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/babylon-backend.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/babylon-backend.js#L924)

```diff
-         (0, Rs.i)(this._material), super.dispose(ss)
+         (0, Ws.k)(this._material), super.dispose(ss)
```
